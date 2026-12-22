import { createWordCache, plainText } from "./words.js";

function active(ctx) {
  if (!ctx.groupId) return ctx.characters?.[ctx.characterId];
}

function favoriteFlag(card) {
  const flag = card.fav ?? card.data?.extensions?.fav;
  return flag === true || flag === "true" || flag === 1 || flag === "1";
}

function strings(value) {
  if (Array.isArray(value)) return value.filter((v) => typeof v === "string");
  return typeof value === "string" ? value.split(",") : [];
}

function metadata(card, tagNames, tagMap, descriptions) {
  const id = card.avatar;
  const data = card.data || {};
  const local = strings(tagMap?.[id])
    .map((key) => tagNames.get(key))
    .filter(Boolean);
  const tags = [...strings(card.tags), ...strings(data.tags), ...local];
  const raw = card.description || data.description || data.creator_notes || "";
  let description = descriptions.get(card);
  if (description?.raw !== raw) {
    description = { raw, text: plainText(raw.slice?.(0, 4096)).slice(0, 280) };
    descriptions.set(card, description);
  }
  return {
    id,
    name: String(card.name || data.name || id),
    file: String(card.chat || ""),
    author: String(data.creator || card.creator || ""),
    desc: description.text,
    cover: id === "none" ? "" : "/characters/" + encodeURIComponent(id),
    tags: [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))],
  };
}

export function createBridge({
  context,
  db,
  notify,
  onChange,
  clickFavorite,
  refreshFavorites,
  rememberCharacter,
  isVisible = () => true,
  excludeGreeting = () => false,
}) {
  const listeners = [];
  const controller = new AbortController();
  const saving = new Map();
  const descriptions = new WeakMap();
  let started = false,
    stopped = false,
    opening = false,
    timer;
  let formSave, preview;
  const changed = () => {
    if (!stopped && !timer)
      timer = setTimeout(() => {
        timer = undefined;
        onChange?.();
      }, 80);
  };

  function locate(id, ctx = context()) {
    const index =
      ctx.characters?.findIndex((card) => card?.avatar === id) ?? -1;
    if (!id || index < 0 || stopped)
      throw new Error("角色已变更，请刷新书架。");
    return { card: ctx.characters[index], index };
  }

  async function request(url, body, readOnly) {
    const ctx = context();
    if (!ctx.getRequestHeaders) throw new Error("当前酒馆未提供请求接口。");
    const headers = new Headers(ctx.getRequestHeaders());
    if (readOnly) headers.set("X-Folio-Read-Only", "1");
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: readOnly ? controller.signal : undefined,
    });
    if (!response.ok)
      throw new Error(
        readOnly ? "无法读取存档，请重试。" : "收藏保存失败，请重试。",
      );
    if (readOnly) return response.json();
  }

  const cache = createWordCache({
    context,
    db,
    changed,
    notify,
    isVisible,
    excludeGreeting,
    read: (url, body) => request(url, body, true),
  });

  function books() {
    const ctx = context();
    const tagNames = new Map(
      (ctx.tags || []).map((tag) => [String(tag.id), tag.name]),
    );
    return (ctx.characters || [])
      .filter((card) => typeof card?.avatar === "string" && card.avatar)
      .map((card) => {
        const info = metadata(card, tagNames, ctx.tagMap, descriptions);
        const fav =
          preview?.id === info.id
            ? preview.wanted
            : (saving.get(info.id) ?? favoriteFlag(card));
        return { ...info, ...cache.summary(card, ctx), fav };
      });
  }

  async function files(id) {
    const { card } = locate(id);
    const result = await cache.files(card);
    return [...new Set([card.chat, ...result].filter(Boolean))];
  }

  function checkSelected(id, file) {
    const card = active(context());
    if (stopped || card?.avatar !== id || (file && card.chat !== file)) {
      throw new Error("酒馆未完成切换，请等待保存结束后重试。");
    }
    return card;
  }

  async function open(id, file) {
    if (opening) throw new Error("正在切换角色，请稍候。");
    opening = true;
    try {
      if (formSave) await formSave.done;
      const { card } = locate(id);
      // ST treats an unknown filename as a request to create a fresh chat.
      // Never switch to a deleted, mistyped or stale search result.
      if (
        file &&
        card.chat !== file &&
        !(await cache.files(card)).includes(file)
      ) {
        throw new Error("找不到该存档，请刷新列表。");
      }
      const ctx = context();
      const { index } = locate(id, ctx);
      if (active(ctx)?.avatar !== id || (file && active(ctx)?.chat !== file)) {
        if (ctx.isGenerating?.()) throw new Error("请等待生成结束后再切换。");
        if (active(ctx)?.avatar !== id) {
          if (!ctx.selectCharacterById)
            throw new Error("当前酒馆不支持切换角色。");
          await ctx.selectCharacterById(index, { switchMenu: false });
        }
        if (checkSelected(id).chat !== file && file) {
          const next = context();
          if (!next.openCharacterChat)
            throw new Error("当前酒馆不支持切换存档。");
          await next.openCharacterChat(file);
        }
      }
      checkSelected(id, file);
      cache.live();
      await rememberCharacter?.(context().characterId);
    } finally {
      opening = false;
    }
  }

  // The host star submits the active editor on a debounce. A second POST
  // would race with that submit. Hold subsequent switches until it settles.
  function waitForEdit(id, wanted) {
    let finish;
    const done = new Promise((resolve) => {
      finish = resolve;
    });
    const timeout = setTimeout(() => settle(false), 6000);
    function settle(ok) {
      clearTimeout(timeout);
      formSave = null;
      finish(ok);
    }
    formSave = { id, wanted, done, settle };
    return done;
  }

  function nativeFavorite(wanted) {
    const id = active(context())?.avatar;
    if (!id || stopped) return;
    clearTimeout(preview?.timeout);
    preview = {
      id,
      wanted,
      timeout: setTimeout(() => {
        preview = null;
        changed();
      }, 6000),
    };
    changed();
  }

  function edited(event) {
    const card = event?.detail?.character || active(context());
    if (!card?.avatar) return;
    if (preview?.id === card.avatar) {
      clearTimeout(preview.timeout);
      preview = null;
    }
    if (formSave?.id === card.avatar)
      formSave.settle(favoriteFlag(card) === formSave.wanted);
    changed();
  }

  async function favorite(id, wanted) {
    const ctx = context();
    const { card } = locate(id, ctx);
    if (saving.has(id)) throw new Error("收藏正在保存，请稍候。");
    if ((preview?.id === id ? preview.wanted : favoriteFlag(card)) === wanted)
      return;
    saving.set(id, wanted);
    changed();
    try {
      const handled = active(ctx)?.avatar === id && clickFavorite?.(wanted);
      if (handled) {
        if (
          started &&
          ctx.eventSource?.on &&
          (ctx.eventTypes || ctx.event_types)?.CHARACTER_EDITED
        ) {
          if (!(await waitForEdit(id, wanted)))
            throw new Error("未确认收藏状态，请检查酒馆原生星标。");
        }
      } else {
        await request(
          "/api/characters/merge-attributes",
          {
            avatar: id,
            fav: wanted,
            data: { extensions: { fav: wanted } },
          },
          false,
        );
      }
      const current = locate(id).card;
      current.fav = wanted;
      if (current.data) (current.data.extensions ??= {}).fav = wanted;
      await refreshFavorites?.();
    } finally {
      saving.delete(id);
      changed();
    }
  }

  async function start() {
    if (started || stopped) return;
    started = true;
    const ctx = context();
    const bus = ctx.eventSource;
    const types = ctx.eventTypes || ctx.event_types || {};
    function on(names, fn) {
      for (const key of new Set(
        names.map((name) => types[name]).filter(Boolean),
      )) {
        if (!bus?.on) return;
        bus.on(key, fn);
        listeners.push(() =>
          (bus.removeListener || bus.off)?.call(bus, key, fn),
        );
      }
    }
    on(["CHARACTER_EDITED"], edited);
    on(["CHATCOMPLETION_MODEL_CHANGED"], cache.refresh);
    on(
      [
        "CHARACTER_DELETED",
        "CHARACTER_RENAMED",
        "CHARACTER_DUPLICATED",
        "CHARACTER_PAGE_LOADED",
      ],
      () => {
        cache.enqueue(context().characters || []);
        changed();
      },
    );
    on(
      [
        "CHAT_CHANGED",
        "CHAT_LOADED",
        "MESSAGE_RECEIVED",
        "MESSAGE_SENT",
        "MESSAGE_EDITED",
        "MESSAGE_UPDATED",
        "MESSAGE_REASONING_EDITED",
        "MESSAGE_REASONING_DELETED",
        "MESSAGE_DELETED",
        "MESSAGE_SWIPED",
        "MESSAGE_SWIPE_DELETED",
        "GENERATION_ENDED",
      ],
      () => {
        cache.live();
        changed();
      },
    );
    on(["CHAT_CREATED", "CHAT_RENAMED", "CHAT_DELETED"], (event) => {
      const ctx = context();
      const card = event?.avatarId
        ? ctx.characters.find((c) => c.avatar === event.avatarId)
        : active(ctx);
      if (card) cache.files(card).catch(() => {});
    });
    await cache.start();
  }

  function destroy() {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(preview?.timeout);
    for (const off of listeners.splice(0)) off();
    formSave?.settle(false);
    controller.abort();
    cache.destroy();
  }

  return {
    books,
    open,
    favorite,
    nativeFavorite,
    files,
    start,
    destroy,
    refreshCounts: cache.refresh,
    refreshActive: cache.refreshActive,
  };
}
