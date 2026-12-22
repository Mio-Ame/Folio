// Pure privacy-redacted diagnostic collector following plugin diagnostics contract.
// Never records character names, book names, group names, or user message text.
export function hashId(input) {
  const str = String(input ?? "");
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 6);
}

function redactText(input, maxLen = 120) {
  const s = String(input ?? "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  return s.length > maxLen ? `${s.slice(0, maxLen)}…(len=${s.length})` : s;
}

function pushRing(list, item, max = 40) {
  list.push(item);
  if (list.length > max) list.splice(0, list.length - max);
}

export function createDiagnostics({
  version = "0.2.0-dev.1",
  startedAt = Date.now(),
  getEnv = () => ({}),
  getCounts = () => ({}),
  getFlags = () => ({}),
} = {}) {
  const actions = [];
  const ui = [];
  const trace = [];
  const errors = [];
  const runs = {};
  let domSnapshot = {};
  const stages = {};

  function stamp() {
    const sec = Math.max(0, (Date.now() - startedAt) / 1000);
    return `+${sec.toFixed(1)}s`;
  }

  function safe(fn) {
    try {
      return fn();
    } catch {
      return undefined;
    }
  }

  function recordAction(name, rawKey) {
    safe(() => {
      const entry = rawKey != null ? `${name}:h=${hashId(rawKey)}` : String(name);
      pushRing(actions, `${stamp()} ${redactText(entry, 64)}`, 40);
    });
  }

  function recordUi(kind, descriptor) {
    safe(() => {
      pushRing(ui, `${stamp()} ${kind}:${redactText(descriptor, 72)}`, 40);
    });
  }

  function recordTrace(mod, key, value) {
    safe(() => {
      pushRing(trace, `${mod}:${key}=${redactText(value, 48)}`, 60);
    });
  }

  function recordError(mod, err) {
    safe(() => {
      const msg = err?.message || String(err || "unknown");
      pushRing(errors, `${stamp()} ${mod}:${redactText(msg, 120)}`, 25);
    });
  }

  function recordRun(name) {
    safe(() => {
      runs[name] = (runs[name] || 0) + 1;
    });
  }

  function snapshotDom(counts, stageName = "live") {
    safe(() => {
      if (!counts || typeof counts !== "object") return;
      domSnapshot = { ...domSnapshot, ...counts };
      stages[stageName] = { at: stamp(), ...counts };
    });
  }

  function buildPayload() {
    const env = safe(() => ({ pluginVersion: version, ...getEnv() })) || {
      pluginVersion: version,
    };
    const counts = safe(getCounts) || {};
    const flags = safe(getFlags) || {};
    return {
      env,
      counts,
      flags,
      actions: [...actions],
      ui: [...ui],
      trace: [...trace],
      errors: [...errors],
      dom: { ...domSnapshot },
      stages: { ...stages },
      runs: { ...runs },
    };
  }

  function build(mode = "dev") {
    const payload = buildPayload();
    if (mode === "short") {
      const e = payload.env;
      return [
        `Folio ${e.pluginVersion} | host=${e.host || "unknown"} ${e.hostVersion || ""}`.trim(),
        `viewport=${e.viewport || "?"} mobile=${Boolean(e.mobileViewport)} path=${e.renderPath || "folio"}`,
        `counts=${JSON.stringify(payload.counts)}`,
        `errors=${payload.errors.length} lastTrace=${payload.trace.slice(-5).join(" | ") || "none"}`,
        `dom=${JSON.stringify(payload.dom)}`,
      ].join("\n");
    }
    return JSON.stringify(payload, null, 2);
  }

  return {
    hashId,
    recordAction,
    recordUi,
    recordTrace,
    recordError,
    recordRun,
    snapshotDom,
    buildPayload,
    build,
  };
}
