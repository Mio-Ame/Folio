// Real read/write API workbench: switch provider (OpenAI/Claude/Gemini/Custom),
// edit Base URL, manage & switch multiple API keys, fetch & select model, connect/test.
import { esc, btn, icon } from "../ui.js";

const PROVIDERS = [
  { id: "openai", label: "OpenAI", selectId: "#model_openai_select", keyInput: "#api_key_openai", secretKey: "api_key_openai", settingModel: "openai_model" },
  { id: "claude", label: "Claude", selectId: "#model_claude_select", keyInput: "#api_key_claude", secretKey: "api_key_claude", settingModel: "claude_model" },
  { id: "makersuite", label: "Gemini", selectId: "#model_google_select", keyInput: "#api_key_makersuite", secretKey: "api_key_makersuite", settingModel: "google_model" },
  { id: "custom", label: "自定义兼容", selectId: "#model_custom_select", keyInput: "#api_key_custom", secretKey: "api_key_custom", settingModel: "custom_model" },
];

export function maskKey(key) {
  const s = String(key || "").trim();
  if (!s) return "未设置";
  return s.length <= 8 ? "****" : `${s.slice(0, 4)}…${s.slice(-4)}`;
}

export function createApiTab(api) {
  let keys = [];
  let fetchedModels = [];
  let statusText = "";
  let loaded = false;

  async function loadKeys() {
    const rows = (await api.db?.all("notes").catch(() => [])) || [];
    keys = rows.filter((r) => r?.kind === "api-key" && !r.deleted);
    loaded = true;
  }

  function currentProviderId(ctx) {
    const sel = typeof document !== "undefined" ? document.querySelector("#chat_completion_source") : null;
    return sel?.value || ctx?.chatCompletionSettings?.chat_completion_source || "openai";
  }

  function providerDef(id) {
    return PROVIDERS.find((p) => p.id === id) || PROVIDERS[0];
  }

  function readModels(def, ctx) {
    const opts = new Set(fetchedModels);
    if (typeof document !== "undefined") {
      const sel = document.querySelector(def.selectId);
      if (sel?.options) {
        for (const o of sel.options) {
          if (o.value) opts.add(o.value);
        }
      }
    }
    const cur = ctx?.chatCompletionSettings?.[def.settingModel] || "";
    if (cur) opts.add(cur);
    return { models: [...opts], current: cur };
  }

  function writeProvider(id, ctx) {
    if (ctx?.chatCompletionSettings) {
      ctx.chatCompletionSettings.chat_completion_source = id;
    }
    if (typeof document !== "undefined") {
      const sel = document.querySelector("#chat_completion_source");
      if (sel && sel.value !== id) {
        sel.value = id;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    ctx?.saveSettingsDebounced?.();
  }

  function writeBaseUrl(url, ctx) {
    const clean = String(url || "").trim();
    if (ctx?.chatCompletionSettings) ctx.chatCompletionSettings.custom_url = clean;
    if (typeof document !== "undefined") {
      const inp = document.querySelector("#custom_api_url_text");
      if (inp) {
        inp.value = clean;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    ctx?.saveSettingsDebounced?.();
  }

  async function writeApiKey(def, keyVal, ctx) {
    const clean = String(keyVal || "").trim();
    if (!clean) return;
    if (typeof document !== "undefined") {
      const inp = document.querySelector(def.keyInput);
      if (inp) {
        inp.value = clean;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    try {
      await fetch("/api/secrets/write", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(ctx?.getRequestHeaders?.() || {}) },
        body: JSON.stringify({ key: def.secretKey, value: clean }),
      });
    } catch {
      // Keep native input write intact even if secret API is unavailable.
    }
    ctx?.saveSettingsDebounced?.();
  }

  function writeModel(def, model, ctx) {
    if (ctx?.chatCompletionSettings) {
      ctx.chatCompletionSettings[def.settingModel] = model;
    }
    if (typeof document !== "undefined") {
      const sel = document.querySelector(def.selectId);
      if (sel) {
        if (![...sel.options].some((o) => o.value === model)) {
          const opt = document.createElement("option");
          opt.value = model;
          opt.textContent = model;
          sel.append(opt);
        }
        sel.value = model;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    ctx?.saveSettingsDebounced?.();
  }

  async function fetchModelsFromEndpoint(baseUrl, keyVal) {
    const clean = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (!clean) throw new Error("请先填写 Base URL");
    const url = clean.endsWith("/models") ? clean : `${clean}/models`;
    const headers = keyVal ? { Authorization: `Bearer ${keyVal}` } : {};
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(url, { method: "GET", headers, signal: ctrl.signal });
      if (!res.ok) throw new Error(`拉取失败（HTTP ${res.status}）`);
      const json = await res.json();
      const list = (json?.data || json?.models || [])
        .map((m) => (typeof m === "string" ? m : m?.id || m?.name))
        .filter(Boolean);
      fetchedModels = list.slice(0, 200);
      return fetchedModels;
    } finally {
      clearTimeout(timer);
    }
  }

  async function render(container) {
    if (!loaded) await loadKeys();
    const ctx = api.context?.() || {};
    const pid = currentProviderId(ctx);
    const def = providerDef(pid);
    const baseUrl =
      (typeof document !== "undefined" ? document.querySelector("#custom_api_url_text")?.value : "") ||
      ctx?.chatCompletionSettings?.custom_url ||
      "";
    const { models, current } = readModels(def, ctx);
    const online =
      ctx.onlineStatus === "no_connection"
        ? "未连接"
        : ctx.onlineStatus || statusText || "就绪";

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-wb-card fl-between">
        <span>连接状态</span>
        <b class="fl-line-val">${esc(statusText || online)}</b>
      </div>

      <label class="fl-wb-label">接口类型</label>
      <div class="fl-segment">${PROVIDERS.map((p) =>
        btn("api-src:" + p.id, p.label, pid === p.id ? "fl-on" : ""),
      ).join("")}</div>

      <label class="fl-wb-label">Base URL</label>
      <input type="text" id="fl-api-url" class="fl-field" spellcheck="false" value="${esc(baseUrl)}" placeholder="https://api.example.com/v1">

      <label class="fl-wb-label">API Key（可直接输入或保存进多 Key 池）</label>
      <div class="fl-row" style="gap:6px">
        <input type="password" id="fl-api-key" class="fl-field fl-grow" spellcheck="false" placeholder="输入新的 API Key">
        <input type="text" id="fl-api-key-note" class="fl-field" style="width:96px" spellcheck="false" placeholder="备注">
      </div>
      <div class="fl-row" style="gap:6px;margin-top:6px;flex-wrap:wrap">
        ${btn("api-save-key", "写入并存 Key", "fl-soft")}
        ${btn("api-fetch-models", "拉取模型", "fl-soft")}
        ${btn("api-connect", "连接 / 测活", "fl-primary")}
      </div>

      <label class="fl-wb-label">模型选择</label>
      <div class="fl-row" style="gap:6px">
        <select id="fl-api-model" class="fl-field fl-grow">
          ${models.map((m) => `<option value="${esc(m)}" ${m === current ? "selected" : ""}>${esc(m)}</option>`).join("") || '<option value="">请先拉取或手动输入模型</option>'}
        </select>
      </div>
      <input type="text" id="fl-api-model-custom" class="fl-field" spellcheck="false" style="margin-top:6px" placeholder="或直接输入模型名后回车应用" value="${esc(current)}">

      ${keys.length
        ? `<label class="fl-wb-label">多 Key 切换</label>
           <div class="fl-wb-list">${keys
             .map(
               (k) => `<div class="fl-wb-card fl-between">
                 <span class="fl-cut"><b>${esc(k.note || k.provider)}</b> <small>${esc(maskKey(k.value))}</small></span>
                 <span class="fl-row" style="gap:4px">
                   ${btn("api-use-key:" + k.id, "使用", "fl-soft")}
                   ${btn("api-del-key:" + k.id, icon("x", 15), "fl-icon", "删除")}
                 </span>
               </div>`,
             )
             .join("")}</div>`
        : ""}
    </div>`;

    container.onchange = (e) => {
      if (e.target.id === "fl-api-url") {
        writeBaseUrl(e.target.value, ctx);
        api.notify("已同步 Base URL");
      } else if (e.target.id === "fl-api-model" && e.target.value) {
        writeModel(def, e.target.value, ctx);
        api.notify("已切换模型：" + e.target.value);
      } else if (e.target.id === "fl-api-model-custom" && e.target.value.trim()) {
        writeModel(def, e.target.value.trim(), ctx);
        api.notify("已应用模型：" + e.target.value.trim());
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, val] = el.dataset.act.split(":");
      try {
        if (act === "api-src") {
          writeProvider(val, ctx);
          fetchedModels = [];
          await render(container);
        } else if (act === "api-save-key") {
          const kv = container.querySelector("#fl-api-key")?.value?.trim();
          const note = container.querySelector("#fl-api-key-note")?.value?.trim() || def.label;
          if (!kv) return api.notify("请先输入 API Key");
          await writeApiKey(def, kv, ctx);
          const rec = { id: `key_${Date.now().toString(36)}`, kind: "api-key", provider: def.id, note, value: kv, updatedAt: Date.now() };
          await api.db?.put("notes", rec);
          keys.unshift(rec);
          api.notify("已写入酒馆并存入 Key 池");
          await render(container);
        } else if (act === "api-use-key") {
          const rec = keys.find((k) => k.id === val);
          if (rec) {
            await writeApiKey(def, rec.value, ctx);
            api.notify(`已切换至 Key：${rec.note}`);
          }
        } else if (act === "api-del-key") {
          keys = keys.filter((k) => k.id !== val);
          await api.db?.delete("notes", val);
          await render(container);
        } else if (act === "api-fetch-models") {
          const url = container.querySelector("#fl-api-url")?.value?.trim() || baseUrl;
          const kv = container.querySelector("#fl-api-key")?.value?.trim() || keys.find((k) => k.provider === def.id)?.value || "";
          writeBaseUrl(url, ctx);
          api.notify("正在拉取模型列表…");
          const list = await fetchModelsFromEndpoint(url, kv);
          statusText = `已拉取 ${list.length} 个模型`;
          await render(container);
        } else if (act === "api-connect") {
          const url = container.querySelector("#fl-api-url")?.value?.trim() || baseUrl;
          const kv = container.querySelector("#fl-api-key")?.value?.trim() || "";
          if (url) writeBaseUrl(url, ctx);
          if (kv) await writeApiKey(def, kv, ctx);
          const nativeBtn =
            document.querySelector("#api_button_openai") ||
            document.querySelector("#api_button");
          if (nativeBtn) nativeBtn.click();
          if (url) {
            await fetchModelsFromEndpoint(url, kv || keys.find((k) => k.provider === def.id)?.value || "");
            statusText = "连接正常";
          } else {
            statusText = "已触发原生连接";
          }
          api.notify(statusText);
          await render(container);
        }
      } catch (err) {
        statusText = err?.message || "连接失败";
        api.notify(statusText);
        await render(container);
      }
    };
  }

  return { render, writeProvider, writeBaseUrl, writeModel, writeApiKey };
}
