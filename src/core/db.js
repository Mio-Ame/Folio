import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

const tables = {
  themeIndex: "id",
  assets: "hash",
  coverCache: "avatarKey",
  sessions: "id",
  wordCache: "key",
  folders: "id",
  notes: "id",
  snapshots: "id",
  personaSnippets: "id",
  plotArcs: "id",
  charMeta: "id",
  apiPool: "id",
  woMeta: "id",
  presetDrafts: "id",
  qrSets: "id",
};

const DB_VERSION = 2;

// WebCrypto is not exposed on plain HTTP LAN origins.
export async function contentHash(blob) {
  const data = await blob.arrayBuffer();
  const subtle = globalThis.crypto?.subtle;
  return bytesToHex(
    subtle
      ? new Uint8Array(await subtle.digest("SHA-256", data))
      : sha256(new Uint8Array(data)),
  );
}

export async function openDB(scope) {
  if (typeof scope !== "string" || !scope.trim())
    throw new Error("缺少 Folio 账户标识");
  const connection = await new Promise((resolve, reject) => {
    const request = indexedDB.open("FolioDB:" + scope, DB_VERSION);
    let blocked = false;
    request.onblocked = () => {
      blocked = true;
      reject(new Error("请关闭其他酒馆标签页后重试"));
    };
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const [name, keyPath] of Object.entries(tables)) {
        if (db.objectStoreNames.contains(name)) continue;
        const store = db.createObjectStore(name, { keyPath });
        if (name === "assets") store.createIndex("refCount", "refCount");
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      if (blocked) db.close();
      else resolve(db);
    };
  });

  // Resolve only on commit. Quota failures can occur after request success.
  function run(name, mode, operation) {
    return new Promise((resolve, reject) => {
      const tx = connection.transaction(name, mode);
      let result;
      tx.oncomplete = () => resolve(result?.result);
      tx.onabort = () => reject(tx.error || new Error("Folio 数据事务已中止"));
      const fail = (error) => {
        reject(error);
        tx.abort();
      };
      try {
        result = operation(tx.objectStore(name), fail);
      } catch (error) {
        fail(error);
      }
    });
  }

  // A synchronous reducer keeps read/modify/write inside one transaction,
  // including when several tabs import the same binary simultaneously.
  function update(name, key, transform) {
    return run(name, "readwrite", (store, fail) => {
      const read = store.get(key);
      const output = {};
      read.onsuccess = () => {
        try {
          const record = transform(read.result);
          if (record === undefined) return;
          if (record[store.keyPath] !== key)
            throw new Error("Folio 记录主键不匹配");
          store.put(record);
          output.result = record;
        } catch (error) {
          fail(error);
        }
      };
      return output;
    });
  }

  async function addAsset({ blob, thumbBlob, width, height }) {
    const hash = await contentHash(blob);
    await update("assets", hash, (previous) =>
      previous
        ? { ...previous, refCount: previous.refCount + 1 }
        : {
            hash,
            mime: blob.type,
            blob,
            thumbBlob,
            width,
            height,
            bytes: blob.size,
            refCount: 1,
          },
    );
    return hash;
  }

  function releaseAsset(hash) {
    return update("assets", hash, (record) => {
      if (record?.refCount > 0)
        return { ...record, refCount: record.refCount - 1 };
    });
  }

  function cleanOrphans() {
    return run("assets", "readwrite", (store) => {
      const count = { result: 0 };
      const keys = store.index("refCount").getAllKeys(0);
      keys.onsuccess = () => {
        for (const key of keys.result) store.delete(key);
        count.result = keys.result.length;
      };
      return count;
    });
  }

  return {
    get: (name, key) => run(name, "readonly", (store) => store.get(key)),
    all: (name) => run(name, "readonly", (store) => store.getAll()),
    put: (name, record) => run(name, "readwrite", (store) => store.put(record)),
    delete: (name, key) => run(name, "readwrite", (store) => store.delete(key)),
    replaceFolders: (records, removeId) =>
      run("folders", "readwrite", (store) => {
        for (const record of records) store.put(record);
        if (removeId) store.delete(removeId);
      }),
    close: () => connection.close(),
    update,
    addAsset,
    releaseAsset,
    cleanOrphans,
  };
}
