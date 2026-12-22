// Lightweight pure-logic EventBus for cross-view and module communication.
export function createEventBus() {
  const map = new Map();
  let errorHandler = null;

  function setErrorHandler(fn) {
    errorHandler = typeof fn === "function" ? fn : null;
  }

  function on(event, handler) {
    if (!event || typeof handler !== "function") return () => {};
    let set = map.get(event);
    if (!set) {
      set = new Set();
      map.set(event, set);
    }
    set.add(handler);
    return () => off(event, handler);
  }

  function once(event, handler) {
    if (typeof handler !== "function") return () => {};
    const wrap = (...args) => {
      off(event, wrap);
      return handler(...args);
    };
    return on(event, wrap);
  }

  function off(event, handler) {
    const set = map.get(event);
    if (!set) return;
    set.delete(handler);
    if (!set.size) map.delete(event);
  }

  function emit(event, payload) {
    const set = map.get(event);
    if (!set?.size) return 0;
    let called = 0;
    for (const handler of [...set]) {
      try {
        handler(payload);
        called++;
      } catch (err) {
        errorHandler?.(event, err);
      }
    }
    return called;
  }

  function clear(event) {
    if (event) map.delete(event);
    else map.clear();
  }

  function listenerCount(event) {
    if (event) return map.get(event)?.size || 0;
    let total = 0;
    for (const set of map.values()) total += set.size;
    return total;
  }

  return { on, once, off, emit, clear, listenerCount, setErrorHandler };
}
