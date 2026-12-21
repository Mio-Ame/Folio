import { icon, btn, ib, cover, esc, words } from "../ui.js";
import { layout, spineWidth, visible } from "./state.js";

const cloth = [
  "#4a667b",
  "#703c3b",
  "#374965",
  "#40584c",
  "#735942",
  "#523f5b",
  "#427481",
];
const time = new Intl.DateTimeFormat("zh-CN", { dateStyle: "short" });

export const asset = (hash) => `<img data-fl-asset="${esc(hash)}" alt="">`;

export function art(book, fallback, cls = "") {
  return !book.cover && fallback
    ? `<span class="fl-art ${cls}">${asset(fallback)}</span>`
    : cover(book, cls);
}

function spine(book, i, state, fallback) {
  const picked = state.selected.has(book.id);
  return `<button class="fl-spine ${picked ? "fl-picked" : ""}" data-fl-book="${esc(book.id)}"
    data-act="shelf-options:${esc(book.id)}" title="${esc(book.name)} · ${esc(words(book))}"
    style="width:${spineWidth(book)}px;height:${210 - ((i * 17) % 28)}px;--fl-cloth:${cloth[i % cloth.length]}">
    ${art(book, fallback, "fl-round")}<b>${esc(book.name)}</b>${picked ? icon("check", 14) : ""}
  </button>`;
}

// Quantize a small sample so pale portrait backgrounds do not dominate the
// binding. Darken the chosen shade for the cream-colored lettering.
function tintSpine(img) {
  const spine = img.closest(".fl-spine");
  if (!spine || !img.naturalWidth) return;
  try {
    const canvas = document.createElement("canvas");
    canvas.height = canvas.width = 12;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 12, 12);
    const pixels = ctx.getImageData(0, 0, 12, 12).data;
    const bins = new Map();
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b, a] = pixels.subarray(i, i + 4);
      if (a < 128 || Math.min(r, g, b) > 225 || Math.max(r, g, b) < 28)
        continue;
      const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
      const bin = bins.get(key) || [0, r, g, b];
      bin[0] += 1 + (Math.max(r, g, b) - Math.min(r, g, b)) / 35;
      bins.set(key, bin);
    }
    const tone = [...bins.values()].sort((a, b) => b[0] - a[0])[0]?.slice(1);
    if (!tone) return;
    const scale = Math.min(
      1,
      94 / (tone[0] * 0.25 + tone[1] * 0.65 + tone[2] * 0.1),
    );
    spine.style.setProperty(
      "--fl-cloth",
      `rgb(${tone.map((c) => Math.round(c * scale)).join(",")})`,
    );
  } catch {
    /* Keep the cloth palette when a thumbnail cannot be sampled. */
  }
}

function tile(book, state, fallback) {
  const p = state.prefs;
  const { id, fav, floors } = book;
  const selected = state.selected.has(id);
  const control = state.batch
    ? btn(
        "shelf-item:" + id,
        selected ? icon("check", 18) : "",
        "fl-pick " + (selected ? "fl-picked" : ""),
        selected ? "取消选择" : "选择角色",
      )
    : btn(
        "shelf-fav:" + id,
        icon("star", 16, fav),
        "fl-fav " + (fav ? "fl-starred" : ""),
        fav ? "取消收藏" : "收藏",
      );
  const badge =
    p.badge && floors != null
      ? `<span class="fl-badge">共 ${Number(floors)} 楼</span>`
      : "";
  const portrait = art(book, fallback, "fl-cover").replace(
    /<\/span>$/,
    badge + "</span>",
  );
  const title = `<b class="fl-cut fl-grow">${esc(book.name)}</b>`;
  const action = "shelf-item:" + id;
  if (p.view === 2) {
    const sub = [book.file, book.author].filter(Boolean).join(" · ");
    const info = [words(book), book.time && time.format(book.time)]
      .filter(Boolean)
      .join(" · ");
    return `<article class="fl-card fl-ink">
      ${btn(action, portrait, "fl-rowcover", book.name)}
      <div class="fl-col fl-grow">
        <div class="fl-row">${btn(action, title, "fl-grow fl-blue fl-title")}${control}</div>
        ${btn(action, `<span class="fl-cut">${esc(sub)}</span><p>${esc(book.desc)}</p><small class="fl-cut">${esc(info)}</small>`, "fl-col fl-grow fl-book-summary")}
      </div>
      ${state.batch ? "" : ib("shelf-options:" + id, "ellipsis", "角色操作", 19)}
    </article>`;
  }
  return (
    btn(action, portrait, "fl-tome", book.name) +
    `<div class="fl-row fl-book-name">${btn(action, title, "fl-title")}${control}</div>` +
    `<small class="fl-cut">${esc(p.words ? words(book) : book.file)}</small>`
  );
}

function renderBox(box, i, state, fallback) {
  const node = document.createElement("div");
  node.className = "fl-bookbox";
  node.dataset.flIndex = i;
  node.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;--fl-cover-h:${box.art || 0}px`;
  if (box.books) {
    const books = box.books
      .map((b, j) => spine(b, j + i * 3, state, fallback))
      .join("");
    node.innerHTML = `<div class="fl-shelfrow">${books}<div class="fl-board"></div></div>`;
  } else {
    node.dataset.flBook = box.book.id;
    node.innerHTML = tile(box.book, state, fallback);
  }
  return node;
}

export function mountCards(api, state, books, fallback) {
  const node = api.root.querySelector(".fl-book-window");
  if (!node) return () => {};
  const { scroll } = api;
  let frame, plan, width, narrow;
  function paint() {
    const w = node.clientWidth;
    if (!w || !node.isConnected) return;
    const small = matchMedia("(max-width: 740px)").matches;
    if (w !== width || narrow !== small) {
      plan = layout(books, state.prefs, (width = w), (narrow = small));
      node.style.height = plan.height + "px";
      node.replaceChildren();
    }
    const start =
      scroll.getBoundingClientRect().top - node.getBoundingClientRect().top;
    const pending = new Set(
      visible(plan, start - 12, start + scroll.clientHeight + 12),
    );
    let changed = false;
    for (const child of [...node.children]) {
      if (!pending.delete(+child.dataset.flIndex)) {
        child.remove();
        changed = true;
      }
    }
    for (const i of pending) {
      const box = renderBox(plan.boxes[i], i, state, fallback);
      const next = [...node.children].find(
        (child) => +child.dataset.flIndex > i,
      );
      node.insertBefore(box, next || null);
      changed = true;
    }
    if (changed) api.refreshCovers();
  }
  function schedule() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
  }
  const load = (event) => tintSpine(event.target);
  node.addEventListener("load", load, true);
  const observer = new ResizeObserver(schedule);
  observer.observe(node);
  observer.observe(scroll);
  scroll.addEventListener("scroll", schedule, { passive: true });
  paint();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    scroll.removeEventListener("scroll", schedule);
    node.removeEventListener("load", load, true);
  };
}
