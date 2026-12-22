// Lazy-loaded WO Advanced Workshop: dual-pane stitch/compare, card update diff/migration,
// and streaming deduplication with strict AbortController & cache release on close/background.
import { createStitchDraft } from "./stitch.js";
import { computeWriteStrategy, diffCards } from "./diff-migrate.js";
import { streamScanDuplicates } from "./dedupe.js";
import { esc, btn } from "../../views/ui.js";

export function createModule(deps = {}) {
  let tab = "stitch";
  let scanAbort = null;
  let bookCache = new Map();
  let lastDupes = [];
  let stitch = createStitchDraft();
  let statusMsg = "";

  function releaseCache() {
    scanAbort?.abort();
    scanAbort = null;
    bookCache.clear();
    lastDupes = [];
    stitch.clear();
    statusMsg = "";
  }

  async function loadBook(name, signal) {
    if (bookCache.has(name)) return bookCache.get(name);
    const ctx = deps.context?.() || {};
    const headers = { "Content-Type": "application/json", ...(ctx.getRequestHeaders?.() || {}) };
    const res = await fetch("/api/worldinfo/get", {
      method: "POST",
      headers,
      body: JSON.stringify({ name }),
      signal,
    });
    if (!res.ok) throw new Error(`读取世界书失败：${name}`);
    const data = await res.json();
    // Bounded cache: release older entries once > 6 books are held.
    if (bookCache.size >= 6) {
      const oldest = bookCache.keys().next().value;
      bookCache.delete(oldest);
    }
    bookCache.set(name, data);
    return data;
  }

  function worldNames() {
    const ctx = deps.context?.() || {};
    if (Array.isArray(ctx.worldNames) && ctx.worldNames.length) return ctx.worldNames;
    if (typeof document === "undefined") return [];
    return [...(document.querySelector("#world_info")?.options || [])]
      .map((o) => o.textContent?.trim())
      .filter(Boolean);
  }

  function render(container, api) {
    const names = worldNames();
    const ctx = deps.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const oldWorld = card?.data?.extensions?.world || "";
    const strat = computeWriteStrategy({
      oldWorldName: oldWorld,
      targetAvatar: card?.avatar,
      characters: ctx.characters || [],
    });

    const opts = names.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
    let body = "";
    if (tab === "stitch") {
      const draft = stitch.getDraft();
      body = `<div class="fl-row" style="gap:6px;flex-wrap:wrap">
        <select id="fl-wo-left" class="fl-field fl-grow">${opts}</select>
        <select id="fl-wo-right" class="fl-field fl-grow">${opts}</select>
        ${btn("woa-load-stitch", "载入对比", "fl-primary")}
      </div>
      <div class="fl-wb-card" style="margin-top:8px">
        <small>所有编辑停留在内存草稿中，仅点击「保存到酒馆」时单次写回，绝不切换当前对话预设。</small>
        <div class="fl-row" style="gap:8px;margin-top:8px">
          <span>草稿条目：<b>${Object.keys(draft?.entries || {}).length}</b> 条</span>
          ${btn("woa-save-stitch", "保存到酒馆", "fl-soft")}
        </div>
      </div>`;
    } else if (tab === "diff") {
      body = `<div class="fl-wb-card">
        <b>当前角色：${esc(card?.name || "未打开角色")}</b>
        <p class="fl-muted">旧世界书：${esc(oldWorld || "未绑定")} · 策略：<b>${strat.mode === "overwrite-in-place" ? "独占原位覆盖" : strat.mode === "save-as-new" ? "共用强制另存新书" : "新建世界书"}</b></p>
        <small>${esc(strat.reason || "请选择新版本角色卡 JSON 进行差异对比。")}</small>
        <div class="fl-row" style="gap:8px;margin-top:10px">
          <input type="file" id="fl-woa-card-file" accept=".json" class="fl-field fl-grow">
        </div>
        <div id="fl-woa-diff-out" class="fl-muted" style="margin-top:8px"></div>
      </div>`;
    } else {
      body = `<div class="fl-wb-card">
        <div class="fl-between">
          <span>共 ${names.length} 本世界书</span>
          <span class="fl-row" style="gap:6px">
            ${btn("woa-scan-dupe", "开始流式查重", "fl-primary")}
            ${btn("woa-abort-dupe", "中止并释放缓存", "fl-soft")}
          </span>
        </div>
        <div class="fl-wb-list" style="margin-top:8px">
          ${lastDupes.length
            ? lastDupes.map((g) => `<div class="fl-wb-card"><b>疑似重复组：</b>${g.map(esc).join(" / ")}</div>`).join("")
            : `<p class="fl-muted">${esc(statusMsg || "关闭弹窗或切到后台会自动中止扫描并释放大 JSON 缓存。")}</p>`}
        </div>
      </div>`;
    }

    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-segment">
        ${btn("woa-tab:stitch", "双栏缝合", tab === "stitch" ? "fl-on" : "")}
        ${btn("woa-tab:diff", "换卡对比", tab === "diff" ? "fl-on" : "")}
        ${btn("woa-tab:dedupe", "流式去重", tab === "dedupe" ? "fl-on" : "")}
      </div>
      <div style="margin-top:10px">${body}</div>
    </div>`;

    container.onchange = async (e) => {
      if (e.target.id === "fl-woa-card-file") {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const newCard = JSON.parse(await file.text());
          const oldData = oldWorld ? await loadBook(oldWorld) : { entries: {} };
          const newEntries = newCard?.data?.character_book?.entries || {};
          const diff = diffCards({ oldCard: card, newCard, oldEntries: oldData.entries, newEntries });
          const out = container.querySelector("#fl-woa-diff-out");
          if (out) {
            out.innerHTML = `字段变更 ${diff.fieldChanges.length} 项 · 世界书新增 ${diff.worldbookDiff.added.length} / 修改 ${diff.worldbookDiff.modified.length} / 移除 ${diff.worldbookDiff.removed.length} · 正则 ${diff.regexDiff.oldCount} → ${diff.regexDiff.newCount}`;
          }
        } catch (err) {
          api?.notify?.(err?.message || "解析新卡失败");
        }
      }
    };

    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, val] = el.dataset.act.split(":");
      try {
        if (act === "woa-tab") {
          tab = val;
          render(container, api);
        } else if (act === "woa-load-stitch") {
          const left = container.querySelector("#fl-wo-left")?.value;
          const right = container.querySelector("#fl-wo-right")?.value;
          if (!left || !right) return;
          const [lb, rb] = await Promise.all([loadBook(left), loadBook(right)]);
          stitch.load({ name: left, ...lb }, { name: right, ...rb });
          const cmp = stitch.compareKeys();
          api?.notify?.(`对比完成：共同 ${cmp.shared.length} 条，左独有 ${cmp.onlyLeft.length}，右独有 ${cmp.onlyRight.length}`);
          render(container, api);
        } else if (act === "woa-save-stitch") {
          const headers = deps.context?.()?.getRequestHeaders?.() || {};
          const savedName = await stitch.saveToHost(fetch, headers);
          api?.notify?.(`已单次写回世界书：${savedName}`);
        } else if (act === "woa-scan-dupe") {
          scanAbort?.abort();
          scanAbort = new AbortController();
          statusMsg = "正在扫描…";
          render(container, api);
          const res = await streamScanDuplicates({
            bookNames: names,
            loadBook,
            signal: scanAbort.signal,
            onProgress: ({ done, total }) => {
              statusMsg = `已扫描 ${done}/${total}`;
            },
          });
          lastDupes = res.groups;
          statusMsg = res.aborted ? "扫描已中止" : `扫描完成，发现 ${lastDupes.length} 组重复世界书`;
          render(container, api);
        } else if (act === "woa-abort-dupe") {
          releaseCache();
          statusMsg = "已中止扫描并释放大 JSON 缓存";
          render(container, api);
        }
      } catch (err) {
        api?.notify?.(err?.message || "操作失败");
      }
    };
  }

  return {
    id: "wo-advanced",
    render,
    releaseCache,
    destroy: releaseCache,
    computeWriteStrategy,
  };
}
