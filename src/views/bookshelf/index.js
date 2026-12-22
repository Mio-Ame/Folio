import { btn, ib, esc, icon } from "../ui.js";
import { preferences, filterBooks, recent, defaults, ranges } from "./state.js";
import { mountCards, art, asset } from "./cards.js";
import { bindDrag } from "./drag.js";
import { createFolders } from "./folders.js";
import { menu, header, options, settings, chooser } from "./settings.js";
import { slicePage, renderPager } from "./pager.js";

function search(state, books) {
  if (!state.search) return "";
  const tags = [...new Set(books.flatMap((b) => b.tags))]
    .filter(Boolean)
    .sort();
  return (
    `<div class="fl-row fl-search">${icon("search")}
    <input type="search" id="fl-shelf-query" data-fl-shelf="query" spellcheck="false" aria-label="搜索角色、作者或存档" placeholder="角色、作者或存档" value="${esc(state.query)}">
    ${btn("shelf-tags", "标签" + icon("chevron-down", 14), state.tag ? "fl-on" : "")}</div>` +
    (state.tags
      ? `<div class="fl-row fl-scroll fl-tags">
      ${tags.length ? ["", ...tags].map((tag) => btn("shelf-tag:" + tag, esc(tag || "全部标签"), tag === state.tag ? "fl-on" : "")).join("") : "暂无原生标签"}
    </div>`
      : "")
  );
}

function stand(state, books, meta) {
  const { view, stand } = state.prefs;
  if (
    !stand ||
    view === 3 ||
    state.search ||
    state.batch ||
    state.current !== "all"
  )
    return "";
  if (stand === 3) {
    const n = meta.slides.length;
    if (!n)
      return btn(
        "shelf-gallery",
        icon("image") + "添加展示台轮播图",
        "fl-soft",
      );
    return `<div class="fl-carousel">${asset(meta.slides[state.slide % n])}
      ${n > 1 ? ib("shelf-slide:-1", "chevron-left", "上一张") + ib("shelf-slide:1", "chevron-right", "下一张") : ""}
    </div>`;
  }
  const top = books
    .filter((b) => (stand === 1 ? b.fav : b.time || b.file))
    .sort(recent)
    .slice(0, 4);
  if (!top.length) return "";
  if (top.length > 1) [top[0], top[1]] = [top[1], top[0]];
  return `<div class="fl-show">${top
    .map((b) =>
      btn("shelf-item:" + b.id, art(b, meta.fallback, "fl-cover"), "", b.name),
    )
    .join("")}<div class="fl-board"></div></div>`;
}

function batchBar(state, here, list) {
  const all = list.every((b) => state.selected.has(b.id));
  return `<div class="fl-batch fl-row fl-card">
    <b>已选 ${state.selected.size}</b>
    ${btn("shelf-all", all ? "取消全选" : "全选")}
    ${btn("shelf-assign-list", "加入分类")}
    ${here ? btn("shelf-unassign:" + here.id, "移出分类") : ""}
    ${btn("shelf-favs:1", "收藏")}${btn("shelf-favs:0", "取消收藏")}
    ${btn("shelf-batch", "完成", "fl-blue")}
  </div>`;
}

export function createShelf(api) {
  const { root, settings: bag, sheet, scroll, close, notify } = api;
  const prefs = (bag.shelf = preferences(bag.shelf));
  const state = {
    prefs,
    current: "all",
    search: false,
    query: "",
    tag: "",
    tags: false,
    selected: new Set(),
    batch: false,
    slide: 0,
    page: 1,
  };
  const folders = createFolders(api, state);
  const unbind = bindDrag(api, state, folders.reorder);
  let list,
    pageMeta = { items: [], page: 1, totalPages: 1, total: 0, pageSize: prefs.pageSize },
    cleanup,
    timer,
    busy = false;

  function results() {
    const books = api.books(),
      meta = folders.meta(),
      here = folders.current();
    const full = filterBooks(books, state, meta.custom, here);
    const size = prefs.paged ? prefs.pageSize : 0;
    pageMeta = slicePage(full, state.page, size);
    state.page = pageMeta.page;
    list = pageMeta.items;
    const classes =
      prefs.view !== 2
        ? ""
        : [
            "fl-list",
            prefs.compact && "fl-compact",
            prefs.lines && "fl-lines",
            !prefs.cards && "fl-plain",
          ]
            .filter(Boolean)
            .join(" ");
    return (
      stand(state, books, meta) +
      (state.batch
        ? batchBar(state, here, list)
        : `<div class="fl-between fl-view"><span class="fl-muted">共 ${full.length} 张角色卡</span>
        <div class="fl-row" style="gap:6px">${btn("wb:wo-advanced", "换卡对比", "fl-soft")}${btn("shelf-settings", icon("sliders-horizontal", 18) + "书架设置")}</div></div>`) +
      (prefs.sort === 3 && !state.batch
        ? "<p class='fl-muted fl-hint'>长按拖动角色卡调整顺序</p>"
        : "") +
      (list.length
        ? `<div class="fl-book-window ${classes}" style="--fl-radius:${prefs.radius}px;--fl-space:${prefs.gap}px;margin-inline:${prefs.view === 2 ? prefs.margin : 0}px"></div>` +
          (prefs.paged && full.length > 0 ? renderPager(pageMeta) : "")
        : `<div class="fl-card fl-col fl-muted">${
            !books.length
              ? "书架还是空的" +
                btn("shelf-native:import", "导入角色卡", "fl-soft")
              : here && !state.query && !state.tag
                ? "分类还没有角色" +
                  btn("shelf-choose", "从全部角色中选择", "fl-soft")
                : "没有符合条件的角色卡"
          }</div>`)
    );
  }

  function render() {
    return (
      folders.tabs() +
      search(state, api.books()) +
      `<section id="fl-results">${results()}</section>`
    );
  }

  function nextSlide(step) {
    const { slides } = folders.meta();
    const img = root.querySelector(".fl-carousel img");
    if (!img || !slides.length) return;
    state.slide = (state.slide + slides.length + step) % slides.length;
    img.outerHTML = asset(slides[state.slide]);
    api.refreshCovers();
  }

  function afterRender() {
    clearInterval(timer);
    cleanup?.();
    const section = root.querySelector("#fl-results");
    if (!section) return;
    cleanup = mountCards(api, state, list, folders.meta().fallback);
    if (
      section.querySelector(".fl-carousel button") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      timer = setInterval(() => {
        if (!document.hidden) nextSlide(1);
      }, 6000);
    for (const strip of root.querySelectorAll(
      ".fl-folders,.fl-trail,.fl-tags",
    )) {
      const active = strip.querySelector(".fl-on");
      if (active) strip.scrollLeft = active.offsetLeft - strip.clientWidth / 2;
    }
  }

  function refresh() {
    const target = root.querySelector("#fl-results");
    if (!target) return;
    target.innerHTML = results();
    afterRender();
    api.refreshCovers();
  }

  function input(el) {
    const key = el.dataset.flShelf;
    if (key === "query") {
      state.query = el.value;
      state.page = 1;
      refresh();
    } else if (key === "pageSize") {
      prefs.pageSize = Number(el.value) || 0;
      prefs.paged = prefs.pageSize > 0;
      state.page = 1;
      api.save();
      scroll.scrollTop = 0;
      refresh();
    } else if (key === "pageJump") {
      const n = Math.max(1, Number(el.value) || 1);
      if (n !== state.page) {
        state.page = n;
        scroll.scrollTop = 0;
        refresh();
      }
    } else if (el.type === "file" && el.files[0]) {
      const file = el.files[0];
      el.value = "";
      return folders.image(key, file);
    } else if (el.type === "range" && Object.hasOwn(ranges, key)) {
      prefs[key] = preferences({ [key]: +el.value })[key];
      el.nextElementSibling.value = prefs[key];
      refresh();
      api.save();
    }
  }

  async function favorites(wanted) {
    if (!state.selected.size || busy) return;
    busy = true;
    try {
      const books = api
        .books()
        .filter((b) => state.selected.has(b.id) && b.fav !== wanted);
      for (const b of books) await api.favorite(b.id, wanted);
      state.batch = false;
      state.selected.clear();
    } finally {
      busy = false;
      api.draw();
    }
  }

  async function action(key, value) {
    const name = key.replace(/^shelf-/, "");
    const selected = state.selected;
    const book = () => api.books().find((b) => b.id === value);
    switch (name) {
      case "native":
        close();
        return api.native(value);
      case "open":
        close();
        return api.open(value);
      case "menu":
        return sheet("书架", menu(folders.current()));
      case "settings":
        return sheet("书架设置", settings(prefs));
      case "views":
        return sheet("书架视图", chooser("view", prefs));
      case "sort-menu":
        return sheet("排序", chooser("sort", prefs));
      case "view":
      case "sort":
        prefs[name] = preferences({ [name]: +value })[name];
        close();
        api.save();
        scroll.scrollTop = 0;
        return api.draw();
      case "pref":
      case "toggle": {
        const [field, n] = value.split(":");
        if (!Object.hasOwn(defaults, field)) return;
        prefs[field] = preferences({
          [field]: name === "toggle" ? !prefs[field] : +n,
        })[field];
        api.save();
        if (field === "excludeGreeting") api.bridge.refreshCounts();
        refresh();
        const top = root.querySelector(".fl-sheet")?.scrollTop || 0;
        sheet("书架设置", settings(prefs));
        root.querySelector(".fl-sheet").scrollTop = top;
        return;
      }
      case "slide":
        return nextSlide(+value);
      case "page":
        state.page = Math.max(1, Number(value) || 1);
        scroll.scrollTop = 0;
        refresh();
        return;
      case "search":
        state.search = !state.search;
        state.query = state.tag = "";
        state.tags = false;
        state.page = 1;
        api.draw();
        // Never auto-focus on mobile/touch to avoid unexpected soft-keyboard popups.
        if (window.innerWidth >= 1024) root.querySelector("#fl-shelf-query")?.focus();
        return;
      case "tags":
        state.tags = !state.tags;
        return api.draw();
      case "tag":
        state.tag = value || "";
        return api.draw();
      case "go":
        state.current = value;
        scroll.scrollTop = 0;
        return api.draw();
      case "options":
        if (!state.batch) return sheet(book().name, options(book()));
      // Selecting a spine while in batch mode follows the other layouts.
      case "item":
        if (!state.batch) {
          close();
          return api.details(value);
        }
        selected.has(value) ? selected.delete(value) : selected.add(value);
        return refresh();
      case "add":
        return folders.assign([value]);
      case "fav":
        close();
        return api.favorite(value, !book().fav);
      case "choose":
        state.current = "all";
        state.batch = false;
      case "batch":
        close();
        state.batch = !state.batch;
        selected.clear();
        return api.draw();
      case "all": {
        const remove = list.every((b) => selected.has(b.id));
        for (const b of list)
          remove ? selected.delete(b.id) : selected.add(b.id);
        return refresh();
      }
      case "favs":
        return favorites(value === "1");
      case "assign-list":
        return selected.size
          ? folders.assign([...selected])
          : notify("请先选择角色卡");
      default:
        return folders.action(name, value);
    }
  }

  return {
    header: () => header(state),
    render,
    afterRender,
    input,
    action,
    destroy() {
      cleanup?.();
      clearInterval(timer);
      unbind();
    },
  };
}
