// Extracted sheet & utility actions to keep controller.js lean (< 350 lines).
import { applyDockHiddenOriginals } from "../adapters/native.js";
import { esc, line, words } from "./ui.js";

export function handleSheetAction({ api, name, v, showDock, tracker, diag }) {
  const { settings, save, draw, sheet, notify } = api;

  if (name === "annual") {
    const books = api.books();
    const totalWords = books.reduce((s, b) => s + (b.words || 0), 0);
    const a = tracker?.summary(Date.now(), totalWords)?.annualSummary || {
      year: new Date().getFullYear(),
      activeDaysCount: 0,
      totalMinutes: 0,
      totalWords,
      peakDay: { id: "—", minutes: 0 },
    };
    sheet(
      `${a.year} 年度阅读手账`,
      `<div class="fl-col" style="gap:8px">
        <div class="fl-info-card fl-between"><span>活跃天数</span><b>${a.activeDaysCount} 天</b></div>
        <div class="fl-info-card fl-between"><span>累计沉浸</span><b>${a.totalMinutes} 分钟</b></div>
        <div class="fl-info-card fl-between"><span>累计字数</span><b>${words({ words: a.totalWords })}</b></div>
        <div class="fl-info-card fl-between"><span>最投入的一天</span><b>${esc(a.peakDay.id)}（${a.peakDay.minutes} 分）</b></div>
      </div>`,
    );
    return true;
  }

  if (name === "dock-rename") {
    const meta = (settings.dockMeta ??= {});
    const next = prompt("输入新显示名称（留空恢复默认）", meta[v]?.alias || "");
    if (next !== null) {
      meta[v] = { ...(meta[v] || {}), alias: next.trim() };
      save();
      api.refreshTargets?.();
      draw();
      showDock(api);
    }
    return true;
  }

  if (name === "dock-hide") {
    const meta = (settings.dockMeta ??= {});
    meta[v] = { ...(meta[v] || {}), hidden: true };
    save();
    api.refreshTargets?.();
    draw();
    showDock(api);
    return true;
  }

  if (name === "dock-hide-orig") {
    const meta = (settings.dockMeta ??= {});
    const next = !meta[v]?.hideOriginal;
    meta[v] = { ...(meta[v] || {}), hideOriginal: next };
    save();
    applyDockHiddenOriginals(settings.dockMeta);
    api.refreshTargets?.();
    showDock(api);
    notify(next ? "已隐藏原生浮标（仍可在收纳坞触发）" : "已恢复显示原生浮标");
    return true;
  }

  if (name === "dock-reset-hidden") {
    if (settings.dockMeta) {
      for (const k of Object.keys(settings.dockMeta)) {
        delete settings.dockMeta[k].hidden;
        delete settings.dockMeta[k].hideOriginal;
      }
      save();
      applyDockHiddenOriginals(settings.dockMeta);
      api.refreshTargets?.();
      showDock(api);
      notify("已恢复所有隐藏入口与原生浮标");
    }
    return true;
  }

  if (name === "diag-export") {
    const text = diag?.build?.("dev") || "{}";
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `folio-diag-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    notify("已导出脱敏诊断报告");
    return true;
  }

  return false;
}
