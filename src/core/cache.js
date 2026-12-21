// Eviction also owns cleanup when a value is replaced or the scope closes.
export function lru(limit, dispose) {
  const values = new Map();
  function remove(key) {
    if (!values.has(key)) return;
    const value = values.get(key);
    values.delete(key);
    dispose(value);
  }
  return {
    get(key) {
      if (!values.has(key)) return;
      const value = values.get(key);
      values.delete(key);
      values.set(key, value);
      return value;
    },
    set(key, value) {
      remove(key);
      values.set(key, value);
      if (values.size > limit) remove(values.keys().next().value);
    },
    remove,
    clear() {
      for (const key of values.keys()) remove(key);
    },
  };
}

export function workQueue(limit) {
  let active = 0;
  const waiting = [];
  function pump() {
    while (active < limit && waiting.length) {
      const { job, resolve, reject } = waiting.shift();
      active++;
      Promise.resolve()
        .then(job)
        .then(resolve, reject)
        .finally(() => {
          active--;
          pump();
        });
    }
  }
  return (job) =>
    new Promise((resolve, reject) => {
      waiting.push({ job, resolve, reject });
      pump();
    });
}

export function fit(width, height, maxEdge) {
  if (!(width > 0 && height > 0)) throw new Error("图片尺寸无效");
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  const scaled = (n) => Math.max(1, Math.round(n * scale));
  return { width: scaled(width), height: scaled(height) };
}

export function backdropLimit({ userAgent, platform, maxTouchPoints }) {
  return /iPhone|iPad|iPod/.test(userAgent) ||
    (platform === "MacIntel" && maxTouchPoints > 1)
    ? 1440
    : 2160;
}
