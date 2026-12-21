import test from "node:test";
import assert from "node:assert/strict";
import "fake-indexeddb/auto";
import { contentHash, openDB } from "../src/core/db.js";
import { backdropLimit, fit, lru, workQueue } from "../src/core/cache.js";
import { createCovers } from "../src/adapters/covers.js";
import { cover } from "../src/views/ui.js";

test("SHA-256 agrees on HTTPS and insecure LAN origins", async (t) => {
  const blob = new Blob(["abc"]);
  const hash =
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
  assert.equal(await contentHash(blob), hash);
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  if (descriptor?.configurable) {
    t.after(() => Object.defineProperty(globalThis, "crypto", descriptor));
    Object.defineProperty(globalThis, "crypto", {
      value: undefined,
      configurable: true,
    });
    assert.equal(await contentHash(blob), hash);
  }
});

test("account isolation and atomic reference counting across tabs", async (t) => {
  const [a, b, other] = await Promise.all(
    ["alpha", "alpha", "beta"].map(openDB),
  );
  t.after(() => [a, b, other].forEach((db) => db.close()));
  const blob = new Blob(["abc"], { type: "image/webp" });
  const asset = { blob, thumbBlob: blob, width: 1, height: 1 };
  const [hash, duplicate] = await Promise.all([
    a.addAsset(asset),
    b.addAsset(asset),
  ]);
  assert.equal(hash, duplicate);
  assert.equal((await a.all("assets")).length, 1);
  assert.equal((await b.get("assets", hash)).refCount, 2);
  assert.equal(await other.get("assets", hash), undefined);
  await a.releaseAsset(hash);
  assert.equal(await b.cleanOrphans(), 0);
  await Promise.all([a.releaseAsset(hash), b.releaseAsset(hash)]);
  assert.equal((await a.get("assets", hash)).refCount, 0);
  assert.equal(await b.cleanOrphans(), 1);
  assert.equal(await a.get("assets", hash), undefined);
  await a.put("folders", { id: 1 });
  await assert.rejects(b.update("folders", 1, () => ({ id: 2 })));
  assert.deepEqual(await a.all("folders"), [{ id: 1 }]);
  await a.put("wordCache", { key: "x", words: 10 });
  assert.equal((await b.get("wordCache", "x")).words, 10);
  await b.delete("wordCache", "x");
  assert.deepEqual(await a.all("wordCache"), []);
});

test("image sizing handles iPad desktop mode, thin images and small originals", () => {
  assert.equal(
    backdropLimit({ platform: "MacIntel", maxTouchPoints: 5 }),
    1440,
  );
  assert.equal(backdropLimit({ userAgent: "iPhone" }), 1440);
  assert.equal(
    backdropLimit({ platform: "MacIntel", maxTouchPoints: 0 }),
    2160,
  );
  assert.deepEqual(fit(1, 10000, 600), { width: 1, height: 600 });
  assert.deepEqual(fit(3000, 4000, 600), { width: 450, height: 600 });
  assert.deepEqual(fit(30, 20, 600), { width: 30, height: 20 });
});

test("LRU releases replaced entries, cold entries and remaining entries once", () => {
  const released = [];
  const cache = lru(2, (value) => released.push(value));
  cache.set("a", 1);
  cache.set("b", 2);
  assert.equal(cache.get("a"), 1);
  cache.set("c", 3);
  cache.set("a", 4);
  cache.clear();
  cache.clear();
  assert.deepEqual(released, [2, 1, 3, 4]);
});

test("work queue recovers after rejection, never exceeds two concurrent jobs", async () => {
  const run = workQueue(2);
  let active = 0,
    peak = 0;
  const jobs = Array.from({ length: 12 }, (_, i) =>
    run(async () => {
      peak = Math.max(peak, ++active);
      await new Promise((resolve) => setImmediate(resolve));
      active--;
      if (i === 0) throw Error();
    }),
  );
  const result = await Promise.allSettled(jobs);
  assert.equal(peak, 2);
  assert.equal(result.filter((job) => job.status === "fulfilled").length, 11);
});

test("visible covers coalesce and validate once, data saver uses stored thumbnails", async (t) => {
  const db = await openDB("covers");
  t.after(() => db.close());
  const origin = "https://local.test";
  const avatarKey = origin + "/image";
  const lastModified = "Wed, 21 Oct 2015 07:28:00 GMT";
  await db.put("coverCache", {
    avatarKey,
    lastModified,
    thumbBlob: new Blob(["image"]),
  });
  let observer;
  globalThis.location = { origin, href: origin };
  globalThis.IntersectionObserver = class {
    constructor(callback) {
      observer = this;
      this.callback = callback;
    }
    observe() {}
    disconnect() {}
    enter(...nodes) {
      this.callback(
        nodes.map((target) => ({ target, isIntersecting: true })),
        this,
      );
    }
  };
  t.after(() => {
    delete globalThis.location;
    delete globalThis.IntersectionObserver;
  });
  const network = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 304 }),
  );
  const revoke = t.mock.method(URL, "revokeObjectURL");
  const images = ["/image", "/image", "https://other.test/img"].map(
    (flSrc) => ({
      isConnected: true,
      dataset: { flSrc },
      hasAttribute: () => false,
    }),
  );
  const root = { querySelectorAll: () => images };
  for (const save of [true, false]) {
    const covers = createCovers({ db, saveData: () => save });
    for (const img of images) img.src = "";
    covers.observe(root);
    assert.equal(network.mock.callCount(), 0);
    observer.enter(...images);
    await t.waitFor(() => assert.match(images[0].src, /^blob:/));
    assert.equal(images[0].src, images[1].src);
    assert.equal(images[2].src, "");
    assert.equal(network.mock.callCount(), save ? 0 : 1);
    covers.destroy();
  }
  assert.equal(revoke.mock.callCount(), 2);
  assert.equal(
    network.mock.calls[0].arguments[1].headers["If-Modified-Since"],
    lastModified,
  );
});

test("a changed avatar replaces both variants and local uploads preserve their original bytes", async (t) => {
  const db = await openDB("replacement");
  const origin = "https://local.test";
  const avatarKey = origin + "/new";
  const previous = new Blob(["old"]);
  const current = new Blob(["new"], { type: "image/jpeg" });
  const modified = "Thu, 22 Oct 2015 07:28:00 GMT";
  await db.put("coverCache", {
    avatarKey,
    lastModified: "Wed, 21 Oct 2015 07:28:00 GMT",
    thumbBlob: previous,
    backdropBlob: previous,
  });
  globalThis.location = { origin, href: origin };
  globalThis.createImageBitmap = async () => ({ width: 3000, height: 4000 });
  globalThis.document = {
    createElement: () => ({
      getContext: () => ({ drawImage() {} }),
      toBlob(callback, type, quality) {
        callback(
          new Blob([JSON.stringify([this.width, this.height, quality])], {
            type,
          }),
        );
      },
    }),
  };
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(current, { headers: { "Last-Modified": modified } }),
  );
  const covers = createCovers({ db });
  t.after(() => {
    covers.destroy();
    db.close();
    delete globalThis.location;
    delete globalThis.createImageBitmap;
    delete globalThis.document;
  });
  const img = {
    isConnected: true,
    dataset: { flSrc: "/new" },
    hasAttribute: () => true,
  };
  covers.observe({ querySelectorAll: () => [img] });
  await t.waitFor(() => assert.match(img.src, /^blob:/));
  const record = await db.get("coverCache", avatarKey);
  assert.equal(record.lastModified, modified);
  assert.deepEqual(JSON.parse(await record.thumbBlob.text()), [450, 600, 0.85]);
  assert.deepEqual(
    JSON.parse(await record.backdropBlob.text()),
    [1620, 2160, 0.93],
  );
  const hash = await covers.add(current);
  const asset = await db.get("assets", hash);
  assert.equal(await asset.blob.text(), "new");
  assert.deepEqual(JSON.parse(await asset.thumbBlob.text()), [180, 240, 0.8]);
  const icon = await db.get("assets", await covers.add(current, "icon"));
  assert.deepEqual([icon.width, icon.height], [96, 128]);
  await covers.release(hash);
  assert.equal(await db.cleanOrphans(), 1);
});

test("covers ship with an escaped native src before observation", (t) => {
  const book = { id: "a #&书.png", cover: "/characters/a.png" };
  const getThumbnailUrl = t.mock.fn(() => '/thumb?file=x&z="y"');
  globalThis.SillyTavern = { getContext: () => ({ getThumbnailUrl }) };
  t.after(() => {
    delete globalThis.SillyTavern;
  });
  assert.match(cover(book), / src="\/thumb\?file=x&amp;z=&quot;y&quot;"/);
  assert.deepEqual(getThumbnailUrl.mock.calls[0].arguments, [
    "avatar",
    book.id,
  ]);
  delete globalThis.SillyTavern;
  assert.ok(
    cover(book).includes(
      ' src="/thumbnail?type=avatar&amp;file=' +
        encodeURIComponent(book.id) +
        '"',
    ),
  );
  assert.doesNotMatch(cover({ id: "none", cover: "" }), /<img/);
});

test("Tauri uses its scroll root and keeps pending covers through a virtual row change", async (t) => {
  globalThis.location = { href: "tauri://localhost/index.html" };
  const body = {};
  const seen = [],
    removed = [];
  let disconnected = 0,
    observer;
  globalThis.IntersectionObserver = class {
    constructor(callback, options) {
      assert.equal(options.root, body);
      this.callback = callback;
      observer = this;
    }
    observe(img) {
      seen.push(img);
    }
    unobserve(img) {
      removed.push(img);
    }
    disconnect() {
      disconnected++;
    }
    enter(...nodes) {
      this.callback(
        nodes.map((target) => ({ target, isIntersecting: true })),
        this,
      );
    }
  };
  const make = (flSrc) =>
    Object.assign(new EventTarget(), {
      isConnected: true,
      dataset: { flSrc },
      src: "/thumbnail",
      hasAttribute: () => false,
      getAttribute() {
        return this.src;
      },
      removeAttribute() {
        this.src = "";
      },
    });
  const first = make("/characters/a.png"),
    second = make("tauri://elsewhere/b.png");
  const images = [first];
  const root = { querySelector: () => body, querySelectorAll: () => images };
  const network = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 304 }),
  );
  const covers = createCovers({
    db: { get: async () => ({ thumbBlob: new Blob(["cover"]) }) },
  });
  t.after(() => {
    covers.destroy();
    delete globalThis.location;
    delete globalThis.IntersectionObserver;
  });
  covers.observe(root);
  observer.enter(first);
  images.push(second);
  covers.observe(root);
  observer.enter(second);
  assert.deepEqual(seen, [first, second]);
  assert.equal(disconnected, 0);
  await t.waitFor(() => assert.match(first.src, /^blob:/));
  assert.equal(network.mock.callCount(), 1);
  const [url, options] = network.mock.calls[0].arguments;
  assert.equal(url, "tauri://localhost/characters/a.png");
  assert.equal(options.credentials, "same-origin");
  first.dispatchEvent(new Event("error"));
  assert.equal(first.src, "/thumbnail");
  first.dispatchEvent(new Event("error"));
  assert.equal(first.src, "");
  images.shift();
  covers.observe(root);
  assert.deepEqual(removed, [first]);
  assert.equal(disconnected, 0);
});
