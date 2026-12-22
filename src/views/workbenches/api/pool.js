// Multi-key API pool manager with masked keys, health checks, failover, and host sync.
export function maskApiKey(key) {
  const s = String(key || "").trim();
  if (!s) return "未填写";
  if (s.length <= 8) return "****";
  return `${s.slice(0, 4)}…${s.slice(-4)}`;
}

export function createApiPool({ db, settings, save, context } = {}) {
  let profiles = [];

  async function load() {
    const rows = (await db?.all("apiPool")) || [];
    profiles = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return profiles;
  }

  async function upsert(input) {
    const now = Date.now();
    const rec = {
      id: input.id || `api_${now.toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      name: String(input.name || "未命名渠道").slice(0, 50),
      provider: String(input.provider || "openai").slice(0, 32),
      endpoint: String(input.endpoint || "").trim(),
      model: String(input.model || "").trim(),
      apiKey: String(input.apiKey || "").trim(),
      note: String(input.note || "").slice(0, 80),
      status: input.status || "unknown", // unknown | ok | error
      lastChecked: input.lastChecked || 0,
      updatedAt: now,
    };
    await db?.put("apiPool", rec);
    const idx = profiles.findIndex((p) => p.id === rec.id);
    if (idx >= 0) profiles[idx] = rec;
    else profiles.unshift(rec);
    return rec;
  }

  async function remove(id) {
    profiles = profiles.filter((p) => p.id !== id);
    await db?.delete("apiPool", id);
    if (settings?.api?.activeProfileId === id) {
      delete settings.api.activeProfileId;
      save?.();
    }
  }

  async function checkHealth(id, fetchFn = globalThis.fetch) {
    const rec = profiles.find((p) => p.id === id);
    if (!rec) throw new Error("未找到渠道配置");
    const base = rec.endpoint.replace(/\/+$/, "");
    if (!base) {
      rec.status = "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: false, message: "请先填写 API 地址" };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const url = base.endsWith("/models") ? base : `${base}/models`;
      const headers = rec.apiKey ? { Authorization: `Bearer ${rec.apiKey}` } : {};
      const res = await fetchFn(url, { method: "GET", headers, signal: controller.signal });
      rec.status = res.ok ? "ok" : "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: res.ok, status: res.status, message: res.ok ? "连接正常" : `HTTP ${res.status}` };
    } catch (err) {
      rec.status = "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: false, message: err?.name === "AbortError" ? "测活超时" : "网络不可达" };
    } finally {
      clearTimeout(timer);
    }
  }

  function applyToHost(id) {
    const rec = profiles.find((p) => p.id === id);
    if (!rec) return false;
    if (settings) {
      settings.api = { ...(settings.api || {}), activeProfileId: rec.id, activeKeyId: rec.id };
      save?.();
    }
    // Best-effort sync with host Connection Manager / TT modelTarget.
    const ctx = context?.();
    if (ctx && rec.model) {
      if (ctx.chatCompletionSettings && "custom_model" in ctx.chatCompletionSettings) {
        ctx.chatCompletionSettings.custom_model = rec.model;
      }
      if (typeof window !== "undefined" && window.__TAURI_RUNNING__) {
        ctx.modelTarget = rec.model;
      }
    }
    return true;
  }

  function failoverNext(currentId) {
    const cur = profiles.find((p) => p.id === currentId);
    const sameProvider = profiles.filter((p) => !cur || p.provider === cur.provider);
    const candidates = sameProvider.filter((p) => p.id !== currentId && p.status !== "error");
    const next = candidates[0] || sameProvider.find((p) => p.id !== currentId) || null;
    if (next) applyToHost(next.id);
    return next;
  }

  return {
    load,
    list: () => profiles,
    upsert,
    remove,
    checkHealth,
    applyToHost,
    failoverNext,
    maskApiKey,
  };
}
