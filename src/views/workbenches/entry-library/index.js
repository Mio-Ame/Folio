// Cross-panel Entry Library: reusable text snippets shared across worldbooks and presets.
import { esc, btn, icon } from "../../ui.js";

export async function renderEntryLibrary(container, api) {
  const db = api.db;
  const rows = ((await db?.all("notes")) || []).filter((r) => r?.kind === "entry-lib" && !r.deleted);

  container.innerHTML = `<div class="fl-wb-section">
    <div class="fl-col" style="gap:2px">
      <b>跨面板条目库</b>
      <small>收藏高频设定片段，随时复制到世界书或预设草稿中复用。</small>
    </div>
    <div class="fl-col" style="gap:6px;margin-top:10px">
      <input type="text" id="fl-elib-title" class="fl-field" spellcheck="false" placeholder="条目标题（如：防傲娇底线 / 古风称谓）">
      <textarea id="fl-elib-body" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="条目正文内容"></textarea>
      ${btn("elib-add", "保存到条目库", "fl-primary")}
    </div>
    <div class="fl-wb-list">${
      rows
        .map(
          (r) => `<div class="fl-wb-card">
        <div class="fl-between">
          <b>${esc(r.title || "未命名条目")}</b>
          <span class="fl-row" style="gap:4px">
            ${btn("elib-copy:" + r.id, "复制", "fl-soft")}
            ${btn("elib-del:" + r.id, icon("x", 15), "fl-icon", "删除条目")}
          </span>
        </div>
        <p class="fl-muted" style="margin-top:4px;white-space:pre-wrap">${esc(String(r.text || "").slice(0, 240))}</p>
      </div>`,
        )
        .join("") || '<p class="fl-muted">暂无收藏条目。</p>'
    }</div>
  </div>`;

  container.onclick = async (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, id] = el.dataset.act.split(":");
    if (act === "elib-add") {
      const title = container.querySelector("#fl-elib-title")?.value?.trim();
      const text = container.querySelector("#fl-elib-body")?.value?.trim();
      if (!title || !text) return api.notify("请填写标题与正文");
      await db?.put("notes", {
        id: `elib_${Date.now().toString(36)}`,
        kind: "entry-lib",
        title,
        text,
        updatedAt: Date.now(),
      });
      api.notify("已保存到条目库");
      await renderEntryLibrary(container, api);
    } else if (act === "elib-copy") {
      const item = rows.find((r) => r.id === id);
      if (item) {
        await navigator.clipboard?.writeText?.(item.text).catch(() => {});
        api.notify("已复制条目内容");
      }
    } else if (act === "elib-del") {
      await db?.delete("notes", id);
      await renderEntryLibrary(container, api);
    }
  };
}
