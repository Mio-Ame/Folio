// Horizontal QR quick-reply bar stored in FolioDB.qrSets.
import { esc, btn } from "../ui.js";

export function createQrBar(api) {
  let items = [];
  let loaded = false;

  async function load() {
    const rows = (await api.db?.all("qrSets").catch(() => [])) || [];
    items = rows.filter((r) => r && !r.deleted);
    if (!items.length) {
      items = [
        { id: "qr_1", label: "继续推进", text: "（请自然推进当前剧情，注重细节描写与人物心理。）" },
        { id: "qr_2", label: "放慢节奏", text: "（请放慢节奏，多写环境氛围与微动作。）" },
        { id: "qr_3", label: "展开对话", text: "（增加角色间的自然对话与试探。）" },
      ];
    }
    loaded = true;
    return items;
  }

  function injectToInput(text, sendNow = false) {
    const ta = document.getElementById("send_textarea");
    if (!ta) return api.notify("未找到输入框");
    ta.value = ta.value ? `${ta.value}\n${text}` : text;
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    if (sendNow) document.getElementById("send_but")?.click();
  }

  async function showManager() {
    if (!loaded) await load();
    api.sheet(
      "QR 快捷回复",
      `<div class="fl-col" style="gap:8px">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-qr-label" class="fl-field" style="width:110px" spellcheck="false" placeholder="按钮名">
          <input type="text" id="fl-qr-text" class="fl-field fl-grow" spellcheck="false" placeholder="快捷回复内容">
          ${btn("qr-add", "添加", "fl-primary")}
        </div>
        <div class="fl-wb-list">${items
          .map(
            (it) => `<div class="fl-wb-card"><div class="fl-between">
              <span class="fl-cut"><b>${esc(it.label)}</b> <small class="fl-muted">${esc(it.text)}</small></span>
              <span class="fl-row" style="gap:4px">
                ${btn("qr-use:" + it.id, "填入", "fl-soft")}
                ${btn("qr-del:" + it.id, "删除", "fl-soft")}
              </span>
            </div></div>`,
          )
          .join("")}</div>
      </div>`,
    );
    const modal = api.root.getElementById("fl-modal");
    const sheetEl = modal?.querySelector(".fl-sheet");
    if (!sheetEl) return;
    sheetEl.addEventListener("click", async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      if (act === "qr-add") {
        e.stopPropagation();
        const label = modal.querySelector("#fl-qr-label")?.value?.trim();
        const text = modal.querySelector("#fl-qr-text")?.value?.trim();
        if (!label || !text) return;
        const rec = { id: `qr_${Date.now().toString(36)}`, label, text, updatedAt: Date.now() };
        await api.db?.put("qrSets", rec);
        items.push(rec);
        await showManager();
      } else if (act === "qr-use") {
        e.stopPropagation();
        const it = items.find((x) => x.id === id);
        if (it) injectToInput(it.text, false);
        api.close();
      } else if (act === "qr-del") {
        e.stopPropagation();
        items = items.filter((x) => x.id !== id);
        await api.db?.delete("qrSets", id);
        await showManager();
      }
    });
  }

  return { load, getItems: () => items, injectToInput, showManager };
}
