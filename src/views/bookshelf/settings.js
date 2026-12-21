import { btn, line, icon, ib } from "../ui.js";
import { ranges } from "./state.js";

const views = ["网格", "流式", "列表", "仿真书脊"];
const signs = ["layout-grid", "panels-top-left", "list", "library-big"];
const sorts = ["最近游玩", "字数", "名称", "自定义"];

export function header(state) {
  return (
    ib(
      "shelf-search",
      state.search ? "x" : "search",
      state.search ? "关闭搜索" : "搜索角色",
    ) +
    ib("shelf-views", signs[state.prefs.view], "书架视图") +
    ib("shelf-menu", "circle-ellipsis", "更多", 24)
  );
}

export function menu(current) {
  return (
    line("shelf-batch", icon("check") + "批量选择") +
    line(
      "shelf-new:" + (current?.id || "all"),
      icon("plus") + (current ? "新建下级分类" : "新建分类"),
    ) +
    line("shelf-folders", icon("folder-tree") + "分类管理") +
    (current
      ? line("shelf-cover:" + current.id, icon("image") + "分类封面") +
        line("shelf-disband:" + current.id, icon("x") + "解散分类")
      : "") +
    line("shelf-native:import", icon("book-image") + "导入角色卡") +
    line("shelf-native:create", icon("user-round") + "新建角色卡") +
    line("shelf-native:group", icon("users") + "新建群聊") +
    line("shelf-settings", icon("sliders-horizontal") + "书架设置") +
    line("shelf-gallery", icon("gallery-horizontal") + "封面图集") +
    line("shelf-sort-menu", icon("arrow-down") + "排序")
  );
}

export function options(book) {
  return (
    line("shelf-open:" + book.id, icon("book-open") + "继续对话") +
    line("shelf-item:" + book.id, icon("info") + "查看详情") +
    line(
      "shelf-fav:" + book.id,
      icon("star", 21, book.fav) + (book.fav ? "取消收藏" : "加入收藏"),
    ) +
    line("shelf-add:" + book.id, icon("folder-tree") + "加入分类")
  );
}

export function chooser(key, prefs) {
  return (
    (key === "view" ? views : sorts)
      .map((label, i) =>
        line(
          "shelf-" + key + ":" + i,
          (key === "view" ? icon(signs[i], 21, i === prefs[key]) : "") + label,
          i === prefs[key] ? icon("check") : "",
        ),
      )
      .join("") + line("shelf-settings", "书架设置")
  );
}

export function settings(p) {
  const toggle = (key, label) =>
    line(
      "shelf-toggle:" + key,
      label,
      icon(p[key] ? "toggle-right" : "toggle-left", 28),
    );
  const range = (key, label) => `<label class="fl-line fl-row">${label}
    <input type="range" data-fl-shelf="${key}" min="${ranges[key][0]}" max="${ranges[key][1]}" value="${p[key]}">
    <output>${p[key]}</output></label>`;
  const segment = (key, labels) =>
    `<div class="fl-segment">${labels
      .map((label, i) =>
        btn("shelf-pref:" + key + ":" + i, label, i === p[key] ? "fl-on" : ""),
      )
      .join("")}</div>`;
  const list =
    toggle("cards", "卡片模式") +
    toggle("compact", "紧凑模式") +
    toggle("lines", "显示分割线") +
    range("gap", "行间距 (px)") +
    range("margin", "左右边距 (px)");
  const grid =
    range("cols", "移动端列数") +
    range("wide", "宽屏列数") +
    range("radius", "封面圆角 (px)") +
    toggle("words", "显示字数");
  return (
    `<div class="fl-col fl-preferences">
      <b>当前存档统计</b>
      ${toggle("excludeGreeting", "排除第 0 楼开场白")}
      <b>展示台</b>${segment("stand", ["隐藏", "收藏", "最近在聊", "轮播图"])}
      ${p.stand === 3 ? line("shelf-gallery", icon("image") + "管理轮播图") : ""}
      <b>排序</b>${segment("sort", sorts)}
      <b>视图</b>${segment("view", views)}
    </div>` +
    (p.view === 3
      ? "<p class='fl-line'>书脊随字数增厚，轻触书脊继续对话或查看详情。此视图会隐藏展示台。</p>"
      : (p.view === 2 ? list : grid) + toggle("badge", "显示楼层角标"))
  );
}
