// Stats view & Annual Ledger modal with non-wrapping right metrics avoiding FAB overlap.
import { esc, icon, btn, line, cover, words } from "./ui.js";

export function renderStats(api, books) {
  const counted = books
    .filter((b) => b.words != null)
    .sort((a, b) => b.words - a.words);
  const totalWords = counted.reduce((total, b) => total + b.words, 0);
  const tr = api.tracker?.summary(Date.now(), totalWords) || {
    todayMinutes: 0,
    streakDays: 0,
    monthWords: totalWords,
  };

  return `<div class="fl-col fl-stats-page">
    <div class="fl-numbers">${[
      ["go:1", "books", "书架角色", books.length, "张"],
      ["quickFav", "star", "收藏角色", books.filter((b) => b.fav).length, "张"],
      ["annual", "calendar-days", "连续陪伴", tr.streakDays, "天"],
    ]
      .map(([a, n, t, v, u]) =>
        btn(
          a,
          `<span class="fl-statIcon">${icon(n, 22)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
          "fl-card",
        ),
      )
      .join("")}</div>
    <section class="fl-card">
      <div class="fl-between">
        <h2>当前存档字数</h2>
        ${btn("annual", "年度手账", "fl-soft")}
      </div>
      <p class="fl-muted">每位角色只计入当前活跃存档。全部分支合计见角色详情。</p>
      <h2 class="fl-blue fl-period">${words({ words: totalWords })}</h2>
      <div class="fl-stats-rows">${counted
        .slice(0, 20)
        .map((b) =>
          line(
            "details:" + b.id,
            cover(b, "fl-round") + `<span class="fl-cut">${esc(b.name)}</span>`,
            `<span class="fl-line-val">${esc(words(b))}${b.tokens == null ? "" : " · " + b.tokens + " Token"}</span>`,
          ),
        )
        .join("") || '<p class="fl-muted">暂无已统计角色</p>'}</div>
    </section>
  </div>`;
}

export function showAnnualLedger(api, books) {
  const totalWords = books.reduce((s, b) => s + (b.words || 0), 0);
  const tr = api.tracker?.summary(Date.now(), totalWords);
  const a = tr?.annualSummary || {
    year: new Date().getFullYear(),
    activeDaysCount: 0,
    totalMinutes: 0,
    totalWords,
    peakDay: { id: "—", minutes: 0, words: 0 },
  };
  api.sheet(
    `${a.year} 年度阅读手账`,
    `<div class="fl-col">
      <div class="fl-wb-card"><b>活跃天数：</b>${a.activeDaysCount} 天</div>
      <div class="fl-wb-card"><b>累计沉浸：</b>${a.totalMinutes} 分钟</div>
      <div class="fl-wb-card"><b>累计阅读字数：</b>${words({ words: a.totalWords })}</div>
      <div class="fl-wb-card"><b>最投入的一天：</b>${esc(a.peakDay.id)}（${a.peakDay.minutes} 分钟）</div>
      <div class="fl-wb-card"><b>收藏角色：</b>${books.filter((b) => b.fav).length} / ${books.length} 张</div>
      ${btn("wb:excerpt", "去书摘工坊制作海报", "fl-primary")}
    </div>`,
  );
}
