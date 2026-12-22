// Home view: Hero card + quick pill bar + 3 non-duplicate KPIs + 7-day cadence + single-column recent list.
import { esc, icon, btn, ib, cover, words, arrow } from "./ui.js";
import { extractQuote } from "../core/content-purifier.js";

const lastTime = (b) => {
  if (!b?.time) return "暂无记录";
  const d = new Date(b.time);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

function fmtWordsShort(n) {
  if (!n) return "0";
  return n >= 10000 ? (n / 10000).toFixed(1) + "万" : String(n);
}

export function renderHome(api, books) {
  if (!books.length) {
    return `<section class="fl-card fl-ink fl-empty fl-col">
      <h2>第一本故事</h2>
      <p>从酒馆导入角色卡，或创建一个新角色。</p>
      ${btn("native-fallback:import", "导入角色卡", "fl-primary") + btn("native-fallback:create", "新建角色卡", "fl-soft")}
    </section>`;
  }

  const i = api.state.slide % Math.min(5, books.length);
  const b = books[i];
  const heroExcerpt = extractQuote(b.quote || b.desc || "翻开故事，开始对话。", 150);
  const stats = [
    ["stack", b.floors == null ? "楼层待统计" : b.floors + " 楼"],
    ["book-open", words(b)],
    ["clock", lastTime(b)],
  ];

  const totalWords = books.reduce((sum, x) => sum + (x.words || 0), 0);
  const tr = api.tracker?.summary(Date.now(), totalWords) || {
    todayMinutes: 0,
    streakDays: 0,
    monthWords: totalWords,
    last7Days: [],
  };
  const maxBar = Math.max(
    1,
    ...(tr.last7Days || []).map((d) => Math.max(d.minutes, Math.round(d.words / 200))),
  );

  const quickBar = `<div class="fl-home-quick fl-row fl-scroll">
    ${btn("wb:snapshot", icon("sliders-horizontal", 16) + "工作台", "fl-pill-btn")}
    ${btn("wb:plot", icon("sparkles", 16) + "剧情管家", "fl-pill-btn")}
    ${btn("wb:persona", icon("user-round", 16) + "积木人设", "fl-pill-btn")}
    ${btn("wb:excerpt", icon("notebook-pen", 16) + "书摘打码", "fl-pill-btn")}
    ${btn("wb:multi-pane", icon("columns", 16) + "多线分屏", "fl-pill-btn")}
  </div>`;

  const kpis = `<div class="fl-numbers">${[
    ["go:2", "clock", "今日沉浸", tr.todayMinutes, "分钟"],
    ["go:2", "sparkles", "连续陪伴", tr.streakDays, "天"],
    ["go:2", "book-open", "本月累计", fmtWordsShort(tr.monthWords), "字"],
  ]
    .map(([a, n, t, v, u]) =>
      btn(
        a,
        `<span class="fl-statIcon">${icon(n, 22)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
        "fl-card",
      ),
    )
    .join("")}</div>`;

  const cadence = tr.last7Days?.length
    ? `<section class="fl-card fl-trend">
        <div class="fl-between"><h2>近 7 日对话节奏</h2>${btn("annual", "年度手账" + arrow, "fl-blue")}</div>
        <div class="fl-plot">${tr.last7Days
          .map((d) => {
            const val = Math.max(d.minutes, Math.round(d.words / 200));
            const pct = val > 0 ? Math.max(12, Math.round((val / maxBar) * 100)) : 6;
            return `<div class="fl-plot-col"><span class="fl-bar" style="height:${pct}%"></span><small>${esc(d.label)}</small></div>`;
          })
          .join("")}</div>
      </section>`
    : "";

  const recentRows = books
    .slice(0, 6)
    .map((x) => {
      const excerpt = extractQuote(x.quote || x.desc || "", 90) || "暂无正文摘录";
      return btn(
        "open:" + x.id,
        `${cover(x, "fl-recent-cover")}
         <div class="fl-recent-meta fl-grow">
           <div class="fl-between">
             <b class="fl-cut">${esc(x.name)}</b>
             <small class="fl-line-val">${esc(lastTime(x))}</small>
           </div>
           <div class="fl-between">
             <small class="fl-cut">${esc(x.file || "新对话")}</small>
             <small class="fl-line-val">${x.floors == null ? "—" : x.floors + " 楼"} · ${esc(words(x))}</small>
           </div>
           <p class="fl-recent-excerpt fl-cut">${esc(excerpt)}</p>
         </div>`,
        "fl-recent-item",
      );
    })
    .join("");

  return `<div class="fl-home fl-col">
    <section class="fl-card fl-current">
      ${cover(b, "fl-halo")}<div class="fl-panorama"></div>
      <div class="fl-between fl-herotop">
        <h2 class="fl-row"><span class="fl-blue">${icon("book-open", 24, true)}</span>正在继续的故事</h2>
        <div class="fl-row fl-stepper">${books.length > 1 ? ib("slide:-1", "chevron-left", "上一位角色", 18) + ib("slide:1", "chevron-right", "下一位角色", 18) : ""}</div>
      </div>
      <div class="fl-story">
        ${btn("details:" + b.id, cover(b, "fl-cover fl-hero"), "fl-hardcover", b.name + " · 查看详情")}
        <div class="fl-blurb">
          ${btn("details:" + b.id, esc(b.name), "fl-name fl-cut")}
          <p class="fl-cut">${esc(b.file || "新对话")}</p>
        </div>
        <div class="fl-badges">${stats.map(([n, t]) => `<span>${icon(n, 16)}${t}</span>`).join("")}</div>
        <p class="fl-quote">${esc(heroExcerpt)}</p>
        <div class="fl-row" style="gap:8px;flex-wrap:wrap">
          ${btn("open:" + b.id, (b.floors === 0 ? "开始对话" : "继续对话") + icon("arrow-right", 19), "fl-primary")}
          ${btn("details:" + b.id, "角色详情", "fl-soft")}
        </div>
      </div>
    </section>
    ${quickBar}
    ${kpis}
    ${cadence}
    <section class="fl-card">
      <div class="fl-between"><h2>最近在聊</h2>${btn("go:1", "查看书架" + arrow, "fl-blue")}</div>
      <div class="fl-recent-list">${recentRows}</div>
    </section>
  </div>`;
}
