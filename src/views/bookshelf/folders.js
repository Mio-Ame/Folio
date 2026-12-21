import { icon, btn, ib, esc, line } from "../ui.js";
import { asset } from "./cards.js";
import { children, customOrder, move, trail } from "./state.js";

const imageInput = (key, label) =>
  `<label class="fl-row fl-line fl-choose">${icon("image")}${label}
    <input hidden type="file" accept="image/png,image/jpeg,image/webp" data-fl-shelf="${esc(key)}">
  </label>`;

export function createFolders(api, state) {
  const { folders, db, covers, sheet, notify } = api;
  let pending = [],
    saving = false;
  const lookup = (id) => folders.find((f) => f.id === id);
  const current = () => lookup(state.current);
  const meta = () =>
    lookup("fl-shelf") || {
      id: "fl-shelf",
      kind: "shelf",
      custom: [],
      fallback: "",
      slides: [],
    };

  async function persist(records, removeId) {
    if (saving) throw Error("正在保存分类，请稍候");
    saving = true;
    try {
      const updates = records.map((f) => ({ ...f, updatedAt: Date.now() }));
      await db.replaceFolders(updates, removeId);
      if (removeId && lookup(removeId))
        folders.splice(folders.indexOf(lookup(removeId)), 1);
      for (const f of updates) {
        const old = lookup(f.id);
        if (old) Object.assign(old, f);
        else folders.push(f);
      }
    } finally {
      saving = false;
    }
  }

  async function reorder(key, from, to) {
    if (key === "flBook") {
      const order = customOrder(api.books(), meta().custom);
      await persist([{ ...meta(), custom: move(order, from, to) }]);
    } else {
      const siblings = children(folders, lookup(from).parent);
      const order = move(siblings, lookup(from), lookup(to));
      await persist(
        order
          .map((f, i) => ({ ...f, order: i }))
          .filter(
            (f, i) => f.id !== siblings[i].id || f.order !== siblings[i].order,
          ),
      );
    }
    api.draw();
  }

  function tab(f, active) {
    const hash = f.cover || meta().fallback;
    return `<button data-act="shelf-go:${esc(f.id)}" data-fl-folder="${esc(f.id)}" class="${active ? "fl-on" : ""}">
      ${hash ? asset(hash) : ""}<span class="fl-cut">${esc(f.name)}</span></button>`;
  }

  function tabs() {
    const here = state.current;
    const path = trail(folders, here);
    const roots = children(folders, "all")
      .map((f) => tab(f, f.id === path[0]?.id))
      .join("");
    const below = children(folders, here)
      .map((f) => tab(f, false))
      .join("");
    const crumbs = path
      .map(
        (f, i) =>
          icon("chevron-right", 14) +
          btn(
            "shelf-go:" + f.id,
            esc(f.name),
            i === path.length - 1 ? "fl-on" : "",
          ),
      )
      .join("");
    return (
      `<nav class="fl-tabs fl-folders fl-scroll">
      ${btn("shelf-go:all", "全部", here === "all" ? "fl-on" : "")}
      ${btn("shelf-go:fav", "收藏", here === "fav" ? "fl-on" : "")}
      ${roots}${ib("shelf-new:all", "plus", "新建分类", 18)}
    </nav>` +
      (path.length
        ? `<div class="fl-row fl-trail fl-scroll">${btn("shelf-go:all", "书架")}${crumbs}${ib("shelf-edit:" + here, "ellipsis", "管理分类")}</div>
      <div class="fl-tabs fl-folders fl-scroll">${below}${btn("shelf-new:" + here, icon("plus", 16) + "下级分类")}</div>`
        : "")
    );
  }

  function picker(id = "all", assign = false) {
    const parent = lookup(id);
    const list = children(folders, id);
    const path = parent
      ? line(
          "shelf-" + (assign ? "pick:" : "folders:") + parent.parent,
          icon("arrow-left") + "上一级",
          "",
        )
      : "";
    const choose =
      assign && parent
        ? btn(
            "shelf-assign:" + id,
            "加入「" + esc(parent.name) + "」",
            "fl-primary",
          )
        : "";
    sheet(
      parent?.name || (assign ? "加入分类" : "分类管理"),
      `<div class="fl-col">${path}${choose}${list
        .map(
          (f, i) =>
            `<div class="fl-row">
          ${btn("shelf-" + (assign ? "pick:" : "folders:") + f.id, icon("folder-tree", 18) + `<span class="fl-cut">${esc(f.name)}</span><small>${f.members.length}</small>`, "fl-grow fl-line")}
          ${
            assign
              ? ib("shelf-assign:" + f.id, "plus", "加入此分类")
              : (i ? ib("shelf-up:" + f.id, "arrow-up", "上移", 18) : "") +
                (i + 1 < list.length
                  ? ib("shelf-down:" + f.id, "arrow-down", "下移", 18)
                  : "") +
                ib("shelf-edit:" + f.id, "ellipsis", "管理分类")
          }
        </div>`,
        )
        .join("")}
        ${line((assign ? "shelf-newpick:" : "shelf-new:") + id, icon("plus") + (parent ? "新建下级分类" : "新建分类"))}
        ${!assign && parent ? line("shelf-edit:" + id, "编辑当前分类") : ""}
      </div>`,
    );
  }

  function editor(f, parent) {
    sheet(
      f ? "管理分类" : parent === "all" ? "新建分类" : "新建下级分类",
      `<div class="fl-col"><input class="fl-field" id="fl-folder-name" aria-label="分类名称" maxlength="40" placeholder="分类名称" value="${esc(f?.name)}">
        ${btn(f ? "shelf-rename:" + f.id : "shelf-create:" + parent, f ? "保存名称" : "创建", "fl-primary")}
        ${f ? line("shelf-cover:" + f.id, "分类封面") + line("shelf-disband:" + f.id, "解散分类") : ""}
      </div>`,
    );
  }

  function assign(ids) {
    pending = ids;
    picker("all", true);
  }

  function gallery(f) {
    const hash = f ? f.cover : meta().fallback;
    const item = (hash, key) =>
      `<div class="fl-row fl-asset">${asset(hash)}${ib("shelf-clear:" + key, "x", "移除图片")}</div>`;
    sheet(
      f ? "分类封面" : "封面图集",
      (hash ? item(hash, f?.id || "fallback") : "") +
        imageInput(
          f?.id || "fallback",
          f ? "选择分类封面" : "默认封面 · 分类和无图角色",
        ) +
        (f
          ? ""
          : imageInput("slide", "添加展示台轮播图") +
            meta()
              .slides.map((hash, i) => item(hash, String(i)))
              .join("")),
    );
    api.refreshCovers();
  }

  async function image(key, file) {
    const folder = lookup(key);
    if (file && key === "slide" && meta().slides.length >= 12)
      return notify("轮播图最多 12 张");
    const hash = file ? await covers.add(file) : "";
    const record = { ...(folder || meta()) };
    let old;
    if (folder || key === "fallback") {
      const field = folder ? "cover" : "fallback";
      old = record[field];
      record[field] = hash;
    } else {
      record.slides = [...record.slides];
      if (hash) record.slides.push(hash);
      else [old] = record.slides.splice(Number(key), 1);
    }
    try {
      await persist([record]);
    } catch (error) {
      if (hash) await covers.release(hash);
      throw error;
    }
    if (old) await covers.release(old);
    if (key === "slide") {
      state.prefs.stand = 3;
      api.save();
    }
    state.slide = 0;
    api.draw();
    gallery(folder);
  }

  async function action(name, id) {
    const f = lookup(id);
    switch (name) {
      case "folders":
        return picker(id || "all");
      case "pick":
        return picker(id, true);
      case "new":
        pending = [];
        return editor(null, id || "all");
      case "newpick":
        return editor(null, id || "all");
      case "edit":
        return editor(f);
      case "cover":
        return gallery(f);
      case "gallery":
        return gallery();
      case "clear":
        return image(id);
      case "up":
      case "down": {
        const siblings = children(folders, f.parent);
        const next = siblings.indexOf(f) + (name === "up" ? -1 : 1);
        await reorder("flFolder", f.id, siblings[next].id);
        return picker(f.parent);
      }
      case "rename":
      case "create": {
        const label = api.root.querySelector("#fl-folder-name").value.trim();
        if (!label || ["全部", "收藏"].includes(label))
          return notify("请使用有效的分类名称");
        const rename = name === "rename";
        const parent = rename ? f.parent : id;
        const siblings = children(folders, parent);
        if (siblings.some((item) => item.name === label && item !== f))
          return notify("同级分类名称已存在");
        const next = rename
          ? { ...f }
          : {
              id:
                "fl-f-" + crypto.getRandomValues(new Uint32Array(3)).join("-"),
              parent,
              order: (siblings.at(-1)?.order ?? -1) + 1,
              members: [],
              cover: "",
            };
        await persist([{ ...next, name: label }]);
        if (!rename && pending.length) return picker(next.id, true);
        state.current = next.id;
        break;
      }
      case "disband":
        return sheet(
          "解散分类",
          `<div class="fl-col"><p>解散「${esc(f.name)}」后，下级分类会移到上一级。所有角色卡和存档都会保留。</p>${btn("shelf-remove:" + id, "确认解散", "fl-primary")}</div>`,
        );
      case "remove": {
        const siblings = children(folders, f.parent);
        const order = (siblings.at(-1)?.order ?? -1) + 1;
        await persist(
          children(folders, id).map((item, i) => ({
            ...item,
            order: order + i,
            parent: f.parent,
          })),
          id,
        );
        if (f.cover) await covers.release(f.cover);
        state.current = f.parent;
        break;
      }
      case "assign":
      case "unassign": {
        const ids = new Set(f.members);
        for (const book of name === "assign" ? pending : state.selected)
          name === "assign" ? ids.add(book) : ids.delete(book);
        await persist([{ ...f, members: [...ids] }]);
        notify(
          name === "assign" ? "已加入「" + f.name + "」" : "已从当前分类移除",
        );
        pending = [];
        state.selected.clear();
        state.batch = false;
        break;
      }
      default:
        return;
    }
    api.close();
    api.draw();
  }
  return { action, tabs, assign, image, meta, current, reorder };
}
