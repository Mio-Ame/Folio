import { backdropLimit, fit, lru, workQueue } from "../core/cache.js";

async function decode(blob) {
  if (globalThis.createImageBitmap) return createImageBitmap(blob);
  const image = new Image();
  const url = URL.createObjectURL(blob);
  try {
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function encode(image, edge, quality) {
  const canvas = document.createElement("canvas");
  Object.assign(canvas, fit(image.width, image.height, edge));
  try {
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    let blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality),
    );
    // Some WebKit / older mobile WebViews return null for WebP encoding.
    if (!blob) {
      blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", Math.min(0.9, quality + 0.05)),
      );
    }
    if (!blob) throw new Error("图片压缩失败");
    return blob;
  } finally {
    canvas.width = canvas.height = 0;
  }
}

async function thumbnail(image) {
  let blob = await encode(image, 240, 0.8);
  for (const quality of [0.6, 0.4]) {
    if (blob.size <= 10240) break;
    blob = await encode(image, 240, quality);
  }
  return blob;
}

export function createCovers({
  db,
  notify,
  saveData = () => navigator.connection?.saveData,
}) {
  const schedule = workQueue(2);
  const pending = new Map();
  const controller = new AbortController();
  const { signal } = controller;
  const urls = lru(32, (item) => {
    URL.revokeObjectURL(item.thumb);
    if (item.large) URL.revokeObjectURL(item.large);
  });
  let warned = false;
  function storageWarning() {
    if (warned || signal.aborted) return;
    warned = true;
    notify?.("封面缓存不可用，本次仅在内存中显示");
  }

  function add(file, kind = "original") {
    return schedule(async () => {
      if (!db) throw new Error("本地存储不可用");
      if (!/^image\/(jpeg|png|webp|gif|avif|bmp)$/i.test(file.type)) {
        throw new Error("请选择 PNG、JPEG、WebP 等位图");
      }
      const image = await decode(file);
      try {
        const edge = kind === "icon" ? 128 : 1920;
        const original = kind === "original";
        const blob = original ? file : await encode(image, edge, 0.93);
        const thumbBlob = await thumbnail(image);
        if (signal.aborted) throw signal.reason;
        return await db.addAsset({
          blob,
          thumbBlob,
          ...fit(image.width, image.height, original ? Infinity : edge),
        });
      } finally {
        image.close?.();
      }
    });
  }

  async function load(avatarKey, large) {
    if (avatarKey.startsWith("asset:")) {
      const asset = await db?.get("assets", avatarKey.slice(6));
      if (asset)
        return { thumbBlob: asset.thumbBlob, backdropBlob: asset.blob };
      return;
    }
    const previous = await db
      ?.get("coverCache", avatarKey)
      .catch(storageWarning);
    const cached = large ? previous?.backdropBlob : previous?.thumbBlob;
    if (signal.aborted) return;
    if (saveData() && previous?.thumbBlob) return previous;
    const headers = {};
    if (cached && previous.lastModified)
      headers["If-Modified-Since"] = previous.lastModified;
    if (cached && previous.etag) headers["If-None-Match"] = previous.etag;
    try {
      const response = await fetch(avatarKey, {
        headers,
        credentials: "same-origin",
        cache: "no-store",
        signal,
      });
      if (response.status === 304) return previous;
      if (response.status === 404 || response.status === 410) {
        urls.remove(avatarKey);
        await db?.delete("coverCache", avatarKey).catch(storageWarning);
        return;
      }
      if (!response.ok) return previous;
      const lastModified = response.headers.get("Last-Modified");
      const etag = response.headers.get("ETag");
      if (
        cached &&
        lastModified &&
        previous.lastModified === lastModified &&
        etag === previous.etag
      )
        return previous;
      const image = await decode(await response.blob());
      try {
        const thumbBlob = await encode(image, 600, 0.85);
        const backdropBlob =
          large && !saveData()
            ? await encode(image, backdropLimit(navigator), 0.93)
            : null;
        const record = {
          avatarKey,
          lastModified,
          etag,
          thumbBlob,
          backdropBlob,
        };
        if (!signal.aborted)
          await db?.put("coverCache", record).catch(storageWarning);
        return record;
      } finally {
        image.close?.();
      }
    } catch {
      // Offline and temporarily unreadable avatars retain the previous thumbnail.
      return previous;
    }
  }

  function active(img) {
    return !signal.aborted && img.isConnected && visible.has(img);
  }

  function paint(img, item) {
    if (active(img))
      img.src = (img.hasAttribute("data-fl-large") && item.large) || item.thumb;
  }

  function request(img) {
    let key;
    if (img.dataset.flAsset) key = "asset:" + img.dataset.flAsset;
    else {
      if (!img.dataset.flSrc) return;
      try {
        // Custom schemes may report a "null" origin on Tauri WebViews; compare protocol + host.
        const base = new URL(location.href);
        const url = new URL(img.dataset.flSrc, base);
        if (
          url.protocol !== base.protocol ||
          url.host !== base.host ||
          url.username ||
          url.password
        )
          return;
        key = url.href;
      } catch {
        return;
      }
    }
    const item = urls.get(key);
    if (item) {
      paint(img, item);
      if (
        key.startsWith("asset:") ||
        (Date.now() < item.expires &&
          (!img.hasAttribute("data-fl-large") || item.large || saveData()))
      )
        return;
    }
    if (pending.has(key)) {
      pending.get(key).add(img);
      return;
    }
    const targets = new Set([img]);
    pending.set(key, targets);
    schedule(async () => {
      const wantsLarge = (node) =>
        active(node) && node.hasAttribute("data-fl-large");
      if (![...targets].some(active)) return;
      const large = [...targets].some(wantsLarge);
      let record = await load(key, large);
      // A hero can join a queued shelf request while its thumbnail is decoding.
      if (
        !signal.aborted &&
        record &&
        !record.backdropBlob &&
        !large &&
        !saveData() &&
        [...targets].some(wantsLarge)
      )
        record = await load(key, true);
      if (signal.aborted || !record?.thumbBlob) return;
      const entry = {
        thumb: URL.createObjectURL(record.thumbBlob),
        large: record.backdropBlob && URL.createObjectURL(record.backdropBlob),
        expires: Date.now() + 60_000,
      };
      urls.set(key, entry);
      for (const node of targets) paint(node, entry);
    })
      .catch(storageWarning)
      .finally(() => pending.delete(key));
  }

  // Keep retained virtual cards visible while other rows are recycled.
  const visible = new Set();
  const tracked = new Map();
  const observers = new Map();

  function observerFor(container) {
    if (!globalThis.IntersectionObserver) return null;
    if (!observers.has(container)) {
      const observer = new IntersectionObserver(
        (entries, source) => {
          for (const { target, isIntersecting } of entries) {
            if (signal.aborted || tracked.get(target)?.observer !== source)
              continue;
            if (isIntersecting) {
              visible.add(target);
              request(target);
            } else visible.delete(target);
          }
        },
        { root: container },
      );
      observers.set(container, observer);
    }
    return observers.get(container);
  }

  function forget(img) {
    const { observer, recover, onLoad } = tracked.get(img);
    observer?.unobserve?.(img);
    img.removeEventListener?.("error", recover);
    if (onLoad) img.removeEventListener?.("load", onLoad);
    tracked.delete(img);
    visible.delete(img);
    for (const targets of pending.values()) targets.delete(img);
  }

  function observe(root) {
    if (signal.aborted) return;
    const images = new Set(
      root.querySelectorAll("img[data-fl-src], img[data-fl-asset]"),
    );
    const scroll = root.querySelector?.(".fl-body") ?? null;
    const used = new Set();
    for (const img of tracked.keys()) {
      if (!images.has(img)) forget(img);
    }
    for (const img of images) {
      const container =
        img.closest?.(".fl-sheet, .fl-scroll, .fl-body") ?? scroll;
      used.add(container);
      if (tracked.get(img)?.container === container) continue;
      if (tracked.has(img)) forget(img);
      const observer = observerFor(container);
      const thumb = img.getAttribute?.("src");
      function onLoad() {
        img.parentElement?.classList?.add?.("fl-img-ok");
      }
      function recover() {
        // A revoked or unreadable Blob must never displace a working thumbnail.
        if (
          thumb &&
          img.src.startsWith("blob:") &&
          img.getAttribute("src") !== thumb
        ) {
          img.src = thumb;
        } else {
          // Reveal the book's initial if even the native thumbnail failed.
          img.parentElement?.classList?.remove?.("fl-img-ok");
          img.removeAttribute("src");
        }
      }
      tracked.set(img, { observer, container, recover, onLoad });
      img.addEventListener?.("load", onLoad);
      img.addEventListener?.("error", recover);
      if (img.complete && img.naturalWidth > 0) onLoad();
      else if (thumb && img.complete && !img.naturalWidth) recover();
      if (observer) observer.observe(img);
      else {
        visible.add(img);
        request(img);
      }
    }
    for (const [container, observer] of observers) {
      if (!used.has(container)) {
        observer.disconnect();
        observers.delete(container);
      }
    }
  }

  return {
    observe,
    add,
    release(hash) {
      urls.remove("asset:" + hash);
      return db?.releaseAsset(hash);
    },
    destroy() {
      controller.abort();
      for (const img of tracked.keys()) forget(img);
      for (const observer of observers.values()) observer.disconnect();
      observers.clear();
      urls.clear();
    },
  };
}
