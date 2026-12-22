// Character Detail 6-Tab sheet: 统计 / 信息 / 手记 / 笔记 / 目录 / 角色.
// Uses safe Markdown rendering (zero raw ### / --- leakage) and supports per-card environment binding.
import { renderSafeMarkdown } from "./safe-markdown.js";
import { detailStats } from "../reading.js";
import { parseChapters } from "../../core/chapter-parser.js";
import { esc, btn, line, cover, icon } from "../ui.js";

const DETAIL_TABS = [
  { id: "stats", label: "统计" },
  { id: "info", label: "信息" },
  { id: "journal", label: "手记" },
  { id: "notes", label: "笔记" },
  { id: "toc", label: "目录" },
  { id: "persona", label: "角色" },
];

export async function showCharDetails(api, id, activeTab = "info") {
  const b = api.books().find((x) => x.id === id);
  if (!b) return api.close();

  const meta = (await api.db?.get("charMeta", id).catch(() => null)) || { id };
  const snapshots = ((await api.db?.all("snapshots").catch(() => [])) || []).filter((s) => s && !s.deleted);
  const allNotes = ((await api.db?.all("notes").catch(() => [])) || []).filter(
    (n) => n && n.charId === id && n.kind !== "entry-lib",
  );
  const mins = api.tracker?.charMinutes(id) || 0;
  const ctx = api.context?.() || {};
  const isCurrent = ctx.characters?.[ctx.characterId]?.avatar === id;
  const chapters = isCurrent ? parseChapters(ctx.chat || []) : [];

  let bodyHtml = "";
  if (activeTab === "stats") {
    bodyHtml = `<div class="fl-wb-card">
      <div id="fl-detail-stats" data-fl-id="${esc(id)}">${detailStats(b)}</div>
      <div style="margin-top:8px"><small>累计陪伴时长：<b>${mins}</b> 分钟</small></div>
    </div>`;
  } else if (activeTab === "info") {
    bodyHtml = `<div class="fl-md-wrap">${renderSafeMarkdown(b.desc || "作者未填写简介。")}</div>
      ${b.tags.length ? `<p class="fl-muted" style="margin-top:8px">标签 · ${b.tags.map(esc).join(" / ")}</p>` : ""}
      <div class="fl-wb-card" style="margin-top:12px">
        <b>本卡专属环境绑定</b>
        <small style="display:block;margin:2px 0 8px">进卡自动切换对应快照，离卡自动还原全局环境。</small>
        <select id="fl-bind-snap" class="fl-field" style="width:100%">
          <option value="">不绑定（跟随全局）</option>
          ${snapshots.map((s) => `<option value="${esc(s.id)}" ${meta.boundSnapshotId === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
        </select>
      </div>`;
  } else if (activeTab === "journal") {
    bodyHtml = `<div class="fl-col" style="gap:8px">
      <div class="fl-row" style="gap:4px">
        <span>个人评分：</span>
        ${[1, 2, 3, 4, 5].map((n) => btn("cd-rate:" + n, icon("star", 20, (meta.rating || 0) >= n), "fl-icon", n + " 星")).join("")}
      </div>
      <textarea id="fl-cd-review" class="fl-field fl-area" spellcheck="false" rows="4" placeholder="记录短评、排雷或食用心得…">${esc(meta.review || "")}</textarea>
      ${btn("cd-save-journal", "保存手记", "fl-primary")}
    </div>`;
  } else if (activeTab === "notes") {
    bodyHtml = allNotes.length
      ? allNotes
          .map(
            (n) => `<div class="fl-wb-card">
              <p>${esc(n.quote || "")}</p>
              ${n.text ? `<small class="fl-muted">批注：${esc(n.text)}</small>` : ""}
              <div class="fl-row" style="margin-top:6px">
                ${btn("cd-to-excerpt:" + n.id, "送入书摘工坊", "fl-soft")}
              </div>
            </div>`,
          )
          .join("")
      : '<p class="fl-muted">暂无划词笔记。在阅读页划选正文即可收藏高光或批注。</p>';
  } else if (activeTab === "toc") {
    bodyHtml = `${line("files:" + id, icon("books") + "切换分卷存档")}
      <div class="fl-wb-list" style="margin-top:8px">
        ${chapters.length
          ? chapters
              .map((c) =>
                line(
                  "read:jump:" + c.floorIndex,
                  `<small>#${c.floorIndex}</small><span class="fl-cut">${esc(c.title)}</span>`,
                  `<small class="fl-line-val">${esc(c.subtitle || "")}</small>`,
                ),
              )
              .join("")
          : `<p class="fl-muted">${isCurrent ? "未在当前存档识别到章节标记。" : "打开该角色后可自动解析分章目录。"}</p>`}
      </div>`;
  } else {
    bodyHtml = `<div class="fl-wb-card">
      <b>当前绑定人设：</b>${esc(ctx.name1 || "未设置")}
      ${meta.personaOverride ? `<p class="fl-muted" style="margin-top:4px">本卡覆写：${esc(meta.personaOverride)}</p>` : ""}
      <div style="margin-top:8px">${btn("wb:persona", "打开积木人设工坊", "fl-soft")}</div>
    </div>`;
  }

  api.sheet(
    b.name,
    `<div class="fl-row fl-detail">
      ${cover(b, "fl-cover")}
      <div class="fl-grow fl-col" style="gap:6px">
        <b>${esc(b.author || "作者未填写")}</b>
        <small>${b.floors ?? "—"} 楼 · ${b.words ?? "待统计"} 字 · ${mins} 分钟</small>
        <div class="fl-row" style="gap:6px;flex-wrap:wrap">
          ${btn("open:" + id, "继续对话", "fl-primary")}
          ${btn("fav:" + id, icon("star", 18, b.fav) + (b.fav ? "已收藏" : "收藏"), "fl-soft")}
          ${btn("wb:wo-advanced", "换卡对比", "fl-soft")}
        </div>
      </div>
    </div>
    <nav class="fl-cd-tabs fl-scroll">${DETAIL_TABS.map((t) => btn("cd-tab:" + t.id, t.label, activeTab === t.id ? "fl-on" : "")).join("")}</nav>
    <div class="fl-cd-body">${bodyHtml}</div>`,
  );

  const modal = api.root.getElementById("fl-modal");
  if (!modal) return;
  const onChange = async (e) => {
    if (e.target.id === "fl-bind-snap" && api.db) {
      const next = { ...meta, boundSnapshotId: e.target.value, updatedAt: Date.now() };
      await api.db.put("charMeta", next);
      api.notify(e.target.value ? "已绑定本卡专属环境" : "已取消绑定");
    }
  };
  const onClick = async (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, val] = el.dataset.act.split(":");
    if (act === "cd-tab") {
      e.stopPropagation();
      await showCharDetails(api, id, val);
    } else if (act === "cd-rate" && api.db) {
      e.stopPropagation();
      await api.db.put("charMeta", { ...meta, rating: Number(val), updatedAt: Date.now() });
      await showCharDetails(api, id, "journal");
    } else if (act === "cd-save-journal" && api.db) {
      e.stopPropagation();
      const review = modal.querySelector("#fl-cd-review")?.value || "";
      await api.db.put("charMeta", { ...meta, review, updatedAt: Date.now() });
      api.notify("手记已保存");
    } else if (act === "cd-to-excerpt") {
      e.stopPropagation();
      const note = allNotes.find((n) => n.id === val);
      api.close();
      await api.openWorkbench?.("excerpt", note?.quote || "");
    }
  };
  modal.onchange = onChange;
  // Use listener scoped to inner sheet so controller click handlers keep working for open/fav/wb.
  const sheetEl = modal.querySelector(".fl-sheet");
  if (sheetEl) sheetEl.addEventListener("click", onClick);
}
