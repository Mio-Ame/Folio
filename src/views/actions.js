// Auxiliary action handlers extracted from controller.js to keep file size well under 450 lines.
import { showAnnualLedger } from "./stats.js";
import { buildBackupPayload, mergeRecordsWithTombstones, auditBeautyConflicts } from "../core/smart-importer.js";
import { esc, btn, line } from "./ui.js";

export async function handleAuxAction(api, name, v) {
  if (name === "annual") {
    showAnnualLedger(api, api.books());
    return true;
  }
  if (name === "all-notes") {
    const notes = ((await api.db?.all("notes").catch(() => [])) || []).filter(
      (n) => n && n.kind !== "entry-lib" && !n.deleted,
    );
    api.sheet(
      "全部笔记与摘录",
      notes.length
        ? notes
            .slice(-40)
            .reverse()
            .map(
              (n) => `<div class="fl-wb-card">
                <p>${esc(n.quote || "")}</p>
                ${n.text ? `<small class="fl-muted">批注：${esc(n.text)}</small>` : ""}
              </div>`,
            )
            .join("")
        : '<p class="fl-muted">暂无笔记。在阅读页划选正文即可快速收藏或批注。</p>',
    );
    return true;
  }
  if (name === "backup") {
    api.sheet(
      "备份与跨设备同步",
      `<div class="fl-col" style="gap:8px">
        <p class="fl-muted">导出包含主题配置、环境快照、人设积木、剧情线、笔记与自定义分类的完整备份。</p>
        ${btn("backup-export", "导出 .folio-backup.json", "fl-primary")}
        <input type="file" id="fl-backup-import" accept=".json" style="display:none">
        ${btn("backup-import-btn", "导入并按时间戳合并备份", "fl-soft")}
        ${btn("audit-beauty", "0-Token 样式冲突体检", "fl-soft")}
      </div>`,
    );
    const modal = api.root.getElementById("fl-modal");
    const sheetEl = modal?.querySelector(".fl-sheet");
    if (sheetEl) {
      sheetEl.addEventListener("change", async (e) => {
        if (e.target.id !== "fl-backup-import") return;
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const parsed = JSON.parse(await file.text());
          if (parsed.format !== "folio-backup" || !parsed.tables) {
            throw new Error("不是有效的 Folio 备份文件");
          }
          for (const [table, remoteList] of Object.entries(parsed.tables)) {
            if (!Array.isArray(remoteList)) continue;
            const localList = (await api.db?.all(table).catch(() => [])) || [];
            const keyPath = table === "wordCache" ? "key" : "id";
            const merged = mergeRecordsWithTombstones(localList, remoteList, keyPath);
            for (const rec of merged) await api.db?.put(table, rec);
          }
          api.notify("已完成时间戳合并导入");
          api.close();
          api.draw();
        } catch (err) {
          api.notify(err?.message || "导入失败");
        }
      });
      sheetEl.addEventListener("click", async (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act === "backup-import-btn") {
          sheetEl.querySelector("#fl-backup-import")?.click();
        } else if (act === "backup-export") {
          e.stopPropagation();
          const tables = {};
          for (const t of ["folders", "notes", "snapshots", "personaSnippets", "plotArcs", "charMeta", "apiPool", "woMeta", "presetDrafts", "qrSets", "themeIndex"]) {
            tables[t] = (await api.db?.all(t).catch(() => [])) || [];
          }
          const payload = buildBackupPayload({ settings: api.settings, tables });
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `folio-backup-${new Date().toISOString().slice(0, 10)}.folio-backup.json`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1200);
          api.notify("已导出备份文件");
        } else if (act === "audit-beauty") {
          e.stopPropagation();
          const stylesText = [...document.querySelectorAll("style")]
            .filter((s) => !s.id.startsWith("fl-"))
            .map((s) => s.textContent || "")
            .join("\n");
          const issues = auditBeautyConflicts(stylesText);
          api.notify(
            issues.length
              ? `体检发现 ${issues.length} 项提示：${issues[0].message}`
              : "体检通过，未发现常见样式冲突。",
          );
        }
      });
    }
    return true;
  }
  if (name === "dock-rename") {
    const meta = (api.settings.dockMeta ??= {});
    const next = prompt("输入新显示名称（留空恢复默认）", meta[v]?.alias || "");
    if (next !== null) {
      meta[v] = { ...(meta[v] || {}), alias: next.trim() };
      api.save();
      api.draw();
      api.openDock?.();
    }
    return true;
  }
  if (name === "dock-hide") {
    const meta = (api.settings.dockMeta ??= {});
    meta[v] = { ...(meta[v] || {}), hidden: true };
    api.save();
    api.draw();
    api.openDock?.();
    return true;
  }
  if (name === "dock-reset-hidden") {
    if (api.settings.dockMeta) {
      for (const k of Object.keys(api.settings.dockMeta)) {
        delete api.settings.dockMeta[k].hidden;
      }
      api.save();
      api.openDock?.();
      api.notify("已恢复所有隐藏入口");
    }
    return true;
  }
  if (name === "storage") {
    const estimate = await navigator.storage?.estimate?.();
    api.sheet(
      "本地存储与诊断",
      `<p>当前站点用量 · ${estimate?.usage != null ? (estimate.usage / 1048576).toFixed(1) + " MB" : "浏览器未提供"}</p>` +
        line("orphans", "清理无引用素材") +
        line("saver", api.settings.saveData ? "关闭省流量模式" : "开启省流量模式") +
        line("diag-export", "导出脱敏诊断报告"),
    );
    return true;
  }
  if (name === "diag-export") {
    const text = api.diag?.build?.("dev") || "{}";
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `folio-diag-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    api.notify("已导出脱敏诊断报告");
    return true;
  }
  return false;
}
