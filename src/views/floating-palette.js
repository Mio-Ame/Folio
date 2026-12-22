// Non-blocking draggable & collapsible Floating Palette (zero dark backdrop).
// Supports 4-tier materials, 2 official base themes, 8 component categories,
// 2,000+ virtualized theme index, .folio-theme export/import, and FL2 share codes.
import { MATERIALS, PALETTE_CATEGORIES, setSlotOverride, resetSlotToTheme } from "../theme/slot-registry.js";
import { exportThemePackage, parseThemePackage, encodeShareCode, decodeShareCode, sliceVirtualThemeList } from "../theme/package-io.js";
import { esc, btn, icon, ib } from "./ui.js";

const ACCENTS = ["#2f74b5", "#397361", "#875636", "#9d5973", "#72609a", "#455363"];

export function createFloatingPalette(api) {
  let hostEl = null;
  let open = false;
  let collapsed = false;
  let activeCat = "material";
  let themeList = [];
  let themeScrollTop = 0;

  function ensureHost() {
    if (!hostEl) {
      hostEl = api.root.getElementById("fl-palette-host");
      if (!hostEl) {
        hostEl = document.createElement("div");
        hostEl.id = "fl-palette-host";
        api.root.querySelector(".fl-body")?.append(hostEl);
      }
    }
    return hostEl;
  }

  async function loadThemeIndex() {
    const rows = (await api.db?.all("themeIndex").catch(() => [])) || [];
    themeList = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }

  function renderCategoryBody() {
    const s = api.settings;
    const mat = s.material || "liquid";
    const fx = s.slots?.effects?.value || { blur: 16, opacity: 0.82 };
    const typo = s.slots?.typography?.value || { size: 15, lineHeight: 1.72, letterSpacing: 0, paragraphGap: 12, fontFamily: "" };
    const wm = s.slots?.cardWatermark?.value || { opacity: 0 };

    if (activeCat === "material") {
      return `<div class="fl-segment">${MATERIALS.map((m) => btn("pal-mat:" + m.id, m.name, mat === m.id ? "fl-on" : "")).join("")}</div>
        <div class="fl-row" style="gap:6px;margin-top:8px">
          ${btn("pal-base:paper", "Paper Glass", s.themeId !== "ink" ? "fl-primary" : "fl-soft")}
          ${btn("pal-base:ink", "Night Ink", s.themeId === "ink" ? "fl-primary" : "fl-soft")}
        </div>
        <div class="fl-colors fl-between" style="margin-top:10px">
          ${ACCENTS.map((c) => btn("pal-color:" + c, c === s.accent ? icon("check", 16) : "", "", c).replace("<button ", `<button style="background:${c}" `)).join("")}
        </div>
        ${mat === "custom"
          ? `<label class="fl-line fl-row"><span>模糊度 (${fx.blur}px)</span><input type="range" min="0" max="32" data-pal-range="blur" value="${fx.blur}"></label>
             <label class="fl-line fl-row"><span>不透明度 (${Math.round((fx.opacity || 0.82) * 100)}%)</span><input type="range" min="50" max="100" data-pal-range="opacity" value="${Math.round((fx.opacity || 0.82) * 100)}"></label>`
          : ""}`;
    }
    if (activeCat === "wallpaper") {
      return `<label class="fl-line fl-row"><span>水印浓度 (${Math.round((wm.opacity || 0) * 100)}%)</span><input type="range" min="0" max="40" data-pal-range="watermark" value="${Math.round((wm.opacity || 0) * 100)}"></label>
        <div class="fl-row" style="gap:6px;margin-top:8px">${btn("shelf-gallery", "管理轮播/封面图集", "fl-soft")}</div>`;
    }
    if (activeCat === "typography") {
      return `<div class="fl-col" style="gap:6px">
        <input type="text" id="pal-font" class="fl-field" spellcheck="false" value="${esc(typo.fontFamily || "")}" placeholder="字体名（如 PingFang SC, serif）">
        <label class="fl-line fl-row"><span>字号 (${typo.size}px)</span><input type="range" min="12" max="22" data-pal-range="size" value="${typo.size}"></label>
        <label class="fl-line fl-row"><span>行距 (${typo.lineHeight})</span><input type="range" min="13" max="22" data-pal-range="lh" value="${Math.round((typo.lineHeight || 1.72) * 10)}"></label>
        <label class="fl-line fl-row"><span>状态栏独立字体</span><input type="checkbox" id="pal-status-font" ${typo.statusFontEnabled ? "checked" : ""}></label>
      </div>`;
    }
    if (activeCat === "themes") {
      const win = sliceVirtualThemeList(themeList, themeScrollTop, 180, 56, 3);
      return `<div class="fl-col" style="gap:8px">
        <div class="fl-row" style="gap:6px;flex-wrap:wrap">
          ${btn("pal-export", "导出 .folio-theme", "fl-primary")}
          <input type="file" id="pal-import-file" accept=".json,.folio-theme" style="display:none">
          ${btn("pal-import-btn", "导入主题包", "fl-soft")}
          ${btn("pal-share-code", "复制分享码", "fl-soft")}
          ${btn("pal-apply-code", "粘贴分享码", "fl-soft")}
        </div>
        <div class="fl-vlist" id="pal-theme-vlist" style="height:180px;overflow:auto;position:relative">
          <div style="height:${win.totalHeight}px;position:relative">
            <div style="position:absolute;inset:0 0 auto 0;transform:translateY(${win.offsetTop}px)">
              ${win.slice.length
                ? win.slice.map((t) => `<div class="fl-wb-card" style="height:50px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center"><span class="fl-cut"><b>${esc(t.name)}</b> <small>${esc(t.authorCard?.author || "")}</small></span>${btn("pal-load-theme:" + t.id, "应用", "fl-soft")}</div>`).join("")
                : '<p class="fl-muted">暂无已保存主题包（支持 2,000+ 虚拟列表流畅浏览）。</p>'}
            </div>
          </div>
        </div>
      </div>`;
    }
    return `<div class="fl-col" style="gap:6px">
      <div class="fl-row" style="gap:6px;flex-wrap:wrap">
        ${btn("pal-width:centered", "桌面同宽居中", "fl-soft")}
        ${btn("pal-width:full", "铺满宽屏", "fl-soft")}
        ${btn("pal-divider:subtle", "极细分隔", "fl-soft")}
        ${btn("pal-divider:line", "清晰线条", "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px">
        ${btn("pal-reset", "重置本项覆盖", "fl-soft")}
        ${btn("hide", s.hide ? "显示右下角调色球" : "隐藏右下角调色球", "fl-soft")}
      </div>
    </div>`;
  }

  function render() {
    const el = ensureHost();
    if (!open) {
      el.innerHTML = "";
      return;
    }
    const cats = [...PALETTE_CATEGORIES, { id: "themes", label: "主题包" }];
    el.innerHTML = `<aside class="fl-fpal ${collapsed ? "fl-fpal-min" : ""}" aria-label="悬浮实时调色盘">
      <header class="fl-between fl-fpal-head">
        <b>实时调色盘</b>
        <div class="fl-row" style="gap:4px">
          ${btn("pal-collapse", collapsed ? "展开" : "折叠", "fl-soft")}
          ${ib("pal-close", "x", "关闭调色盘")}
        </div>
      </header>
      ${collapsed ? "" : `<div class="fl-fpal-body">${renderCategoryBody()}</div>
        <nav class="fl-fpal-cats fl-scroll">${cats.map((c) => btn("pal-cat:" + c.id, c.label, activeCat === c.id ? "fl-on" : "")).join("")}</nav>`}
    </aside>`;

    const box = el.querySelector(".fl-fpal");
    box.querySelector("#pal-theme-vlist")?.addEventListener("scroll", (e) => {
      themeScrollTop = e.target.scrollTop;
      render();
    });
    box.oninput = (e) => {
      const k = e.target.dataset?.palRange;
      if (k === "blur") setSlotOverride(api.settings, "effects", { blur: Number(e.target.value) });
      else if (k === "opacity") setSlotOverride(api.settings, "effects", { opacity: Number(e.target.value) / 100 });
      else if (k === "watermark") setSlotOverride(api.settings, "cardWatermark", { opacity: Number(e.target.value) / 100 });
      else if (k === "size") setSlotOverride(api.settings, "typography", { size: Number(e.target.value) });
      else if (k === "lh") setSlotOverride(api.settings, "typography", { lineHeight: Number(e.target.value) / 10 });
      else return;
      api.save();
      api.applyTheme?.();
    };
    box.onchange = async (e) => {
      if (e.target.id === "pal-font") {
        setSlotOverride(api.settings, "typography", { fontFamily: e.target.value });
        api.save();
        api.applyTheme?.();
      } else if (e.target.id === "pal-status-font") {
        setSlotOverride(api.settings, "typography", { statusFontEnabled: e.target.checked });
        api.save();
        api.applyTheme?.();
      } else if (e.target.id === "pal-import-file") {
        const f = e.target.files?.[0];
        if (!f) return;
        try {
          const pkg = parseThemePackage(await f.text());
          await api.db?.put("themeIndex", pkg);
          themeList.unshift(pkg);
          api.settings.themeId = pkg.baseThemeId;
          api.settings.material = pkg.material;
          if (pkg.accent) api.settings.accent = pkg.accent;
          api.settings.slots = pkg.slots;
          api.save();
          api.applyTheme?.();
          api.notify(`已导入主题「${pkg.name}」 · 作者：${pkg.authorCard.author}`);
          render();
        } catch (err) {
          api.notify(err?.message || "导入主题包失败");
        }
      }
    };
    box.onclick = async (e) => {
      const target = e.target.closest("[data-act]");
      if (!target) return;
      const [act, val] = target.dataset.act.split(":");
      if (act === "pal-close") {
        open = false;
        render();
      } else if (act === "pal-collapse") {
        collapsed = !collapsed;
        render();
      } else if (act === "pal-cat") {
        activeCat = val;
        if (val === "themes") await loadThemeIndex();
        render();
      } else if (act === "pal-mat") {
        api.settings.material = val;
        api.save();
        api.applyTheme?.();
        render();
      } else if (act === "pal-base") {
        api.settings.themeId = val;
        delete api.settings.accent;
        api.save();
        api.applyTheme?.();
        api.draw();
        render();
      } else if (act === "pal-color") {
        api.settings.accent = val;
        api.save();
        api.applyTheme?.();
        render();
      } else if (act === "pal-width") {
        setSlotOverride(api.settings, "readingTheme", { widthMode: val });
        api.save();
        api.applyTheme?.();
      } else if (act === "pal-divider") {
        setSlotOverride(api.settings, "floorDivider", { style: val });
        api.save();
        api.applyTheme?.();
      } else if (act === "pal-reset") {
        resetSlotToTheme(api.settings);
        api.save();
        api.applyTheme?.();
        api.notify("已恢复官方基准槽位");
        render();
      } else if (act === "pal-export") {
        const pkg = exportThemePackage({
          settings: api.settings,
          name: "我的 Folio 主题",
          author: api.context?.()?.name1 || "作者",
        });
        const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${pkg.name}.folio-theme`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        api.notify("已导出 .folio-theme 主题包");
      } else if (act === "pal-import-btn") {
        box.querySelector("#pal-import-file")?.click();
      } else if (act === "pal-share-code") {
        const code = encodeShareCode(api.settings);
        await navigator.clipboard?.writeText?.(code).catch(() => {});
        api.notify("已复制配置分享码");
      } else if (act === "pal-apply-code") {
        const raw = prompt("粘贴 FL2: 开头的配置分享码");
        if (!raw) return;
        try {
          const decoded = decodeShareCode(raw);
          Object.assign(api.settings, decoded);
          api.save();
          api.applyTheme?.();
          api.notify("已应用分享码主题配置");
          render();
        } catch (err) {
          api.notify(err?.message || "分享码无效");
        }
      } else if (act === "pal-load-theme") {
        const pkg = themeList.find((x) => x.id === val);
        if (pkg) {
          api.settings.themeId = pkg.baseThemeId;
          api.settings.material = pkg.material;
          if (pkg.accent) api.settings.accent = pkg.accent;
          api.settings.slots = pkg.slots || {};
          api.save();
          api.applyTheme?.();
          api.notify(`已应用：${pkg.name}`);
        }
      } else if (act === "hide") {
        api.settings.hide = !api.settings.hide;
        api.save();
        api.draw();
        render();
      } else if (act === "shelf-gallery") {
        open = false;
        render();
        api.dispatch?.("shelf-gallery");
      }
    };
  }

  return {
    open(cat = "material") {
      activeCat = cat || "material";
      open = true;
      collapsed = false;
      if (activeCat === "themes") loadThemeIndex().then(render);
      else render();
    },
    close() {
      open = false;
      render();
    },
    toggle() {
      open = !open;
      render();
    },
    isOpen: () => open,
  };
}
