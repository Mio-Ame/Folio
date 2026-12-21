// Count the selected message text only. A Han character or kana counts as
// one 字. Words and numbers in space-separated languages count once each.
const word =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])[\p{L}\p{M}\p{N}])+/gu;

export function plainText(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(
      /<(think|thinking|reasoning|analysis|style|script|iframe|details|statusbar)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi,
      " ",
    )
    .replace(
      /<!--[\s\S]*?(?:-->|$)|<\/?[a-z][^>]*>|!\[[^\]]*\]\([^)]*\)/gi,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
}

function lastLine(text) {
  const tail = text.slice(-500);
  const dialogue = tail.match(/“[^”]+”|「[^」]+」|『[^』]+』|"[^"]+"/g);
  const sentence = tail.match(/[^。！？!?.]+[。！？!?.]*/g);
  return (dialogue?.at(-1) || sentence?.at(-1) || tail).trim().slice(-150);
}

export function timestamp(value, ctx) {
  if (!value) return 0;
  const ms =
    Number(value) ||
    Date.parse(value) ||
    Number(ctx.timestampToMoment?.(value));
  return ms > 0 && ms <= 8.64e15 ? ms : 0;
}

// Message objects are owned by ST. Reuse counts across edits, swipes and
// insertions without annotating them or pinning a previous chat in memory.
export function createCounter() {
  const memo = new WeakMap();
  return (messages, ctx) => {
    let words = 0,
      quote = "",
      floors = 0,
      time = 0;
    for (const row of messages) {
      if (typeof row?.mes !== "string") continue; // Includes the JSONL header.
      floors++;
      if (row.is_system) continue;
      let count = memo.get(row);
      if (count?.mes !== row.mes) {
        const text = plainText(row.mes);
        count = {
          mes: row.mes,
          words: text.match(word)?.length || 0,
          quote: lastLine(text),
        };
        memo.set(row, count);
      }
      words += count.words;
      if (count.quote) quote = count.quote;
      if (row.send_date) time = row.send_date;
    }
    return { words, floors, quote, time: timestamp(time, ctx) };
  };
}

function revision(card) {
  return JSON.stringify([card.date_last_chat, card.chat_size, card.chat]);
}

function knownEmpty(card) {
  return (
    Number(card.chat_size) === 0 &&
    card.chat_size != null &&
    !card.date_last_chat
  );
}

const prefix = "shelf:1:";

// Keep a single summary per avatar. Full messages are never written to IDB.
// The file list has its own freshness check because switching the active
// volume changes the word count even if no files were added or removed.
export function createWordCache({
  context,
  db,
  read,
  changed,
  notify,
  isVisible,
}) {
  const rows = new Map();
  const listing = new Map();
  const count = createCounter();
  const queue = new Set();
  let stopped = false,
    ready = false,
    busy = false,
    warned = false;
  let timer, idle, repaint;
  function storageWarning() {
    if (warned || stopped) return;
    warned = true;
    notify?.("字数缓存不可用，本次仅在内存中更新。");
  }

  function save(id, update, immediate = false) {
    if (stopped) return;
    const previous = rows.get(id);
    if (
      previous &&
      Object.keys(update).every((key) => previous[key] === update[key])
    )
      return;
    const row = { ...previous, key: prefix + id, ...update };
    rows.set(id, row);
    if (db) db.put("wordCache", row).catch(storageWarning);
    if (immediate) changed();
    else if (!repaint)
      repaint = setTimeout(() => {
        repaint = undefined;
        changed();
      }, 600);
  }

  function live() {
    const ctx = context();
    const card = ctx.characters?.[ctx.characterId];
    if (ctx.groupId || !card?.avatar || !card.chat || !Array.isArray(ctx.chat))
      return;
    const prev = rows.get(card.avatar);
    if (prev?.file !== card.chat && prev?.files?.length) {
      queue.add(card.avatar);
      schedule();
    }
    save(
      card.avatar,
      {
        file: card.chat,
        statsRevision: revision(card),
        ...count(ctx.chat, ctx),
      },
      true,
    );
  }

  function summary(card, ctx) {
    const item = rows.get(card.avatar);
    const active = item?.file === card.chat && item?.words != null;
    const fallback = knownEmpty(card) ? 0 : null;
    let words = active ? item.words : fallback;
    let floors = active ? item.floors : fallback;
    for (const part of item?.history ?? []) {
      if (part.file === card.chat) continue;
      words = (words ?? 0) + part.words;
      floors = (floors ?? 0) + part.floors;
    }
    return {
      files: [...new Set([card.chat, ...(item?.files || [])].filter(Boolean))],
      words,
      floors,
      time: Math.max(
        timestamp(card.date_last_chat, ctx),
        active ? item.time : 0,
      ),
      quote: active ? item.quote : "",
    };
  }

  async function list(card) {
    const id = card.avatar;
    const rev = revision(card);
    const data = await read("/api/characters/chats", {
      avatar_url: id,
      simple: true,
    });
    if (!data || typeof data !== "object" || data.error) {
      if (knownEmpty(card)) return [];
      throw new Error("未能读取存档列表，请重试。");
    }
    const files = [
      ...new Set(
        Object.values(data)
          .map(
            (entry) =>
              entry?.file_id || entry?.file_name?.replace(/\.jsonl$/i, ""),
          )
          .filter((file) => typeof file === "string" && file),
      ),
    ];
    const previous = rows.get(id);
    if (
      previous?.listRevision !== rev ||
      previous.files.length !== files.length ||
      files.some((file, i) => previous.files[i] !== file)
    ) {
      const history = (previous?.history ?? []).filter(
        (part) => files.includes(part.file) && part.file !== card.chat,
      );
      save(id, { files, listRevision: rev, history });
      queue.add(id);
      schedule();
    }
    return files;
  }

  function files(card) {
    const id = card.avatar;
    if (!listing.has(id))
      listing.set(
        id,
        list(card).finally(() => listing.delete(id)),
      );
    return listing.get(id);
  }

  async function fill(card) {
    const id = card.avatar;
    const rev = revision(card);
    let item = rows.get(id);
    const names = item?.listRevision === rev ? item.files : await files(card);
    const ctx = context();
    item = rows.get(id);
    if (stopped || rev !== revision(card)) return;
    // Only one file per idle slot. Prioritize the current save, then
    // put this avatar at the back of the queue while history is incomplete.
    const current =
      names.includes(card.chat) &&
      item?.statsRevision !== rev &&
      (ctx.groupId || ctx.characters?.[ctx.characterId]?.avatar !== id);
    const file = current ? card.chat : pendingVolume(card, item, rev);
    if (!file) return;
    const messages = await read("/api/chats/get", {
      ch_name: card.name,
      file_name: file,
      avatar_url: id,
    });
    if (stopped || rev !== revision(card) || !Array.isArray(messages)) return;
    if (rows.get(id) !== item) {
      queue.add(id);
      return;
    }
    const stats = count(messages, ctx);
    if (current) save(id, { file, statsRevision: rev, ...stats });
    else {
      const history = (item.history ?? []).filter((part) => part.file !== file);
      // Excerpts are only cached for the current volume.
      history.push({ file, rev, words: stats.words, floors: stats.floors });
      save(id, { history });
    }
    if (pendingVolume(card, rows.get(id), rev)) queue.add(id);
  }

  function pendingVolume(card, item, rev) {
    if (!item?.files?.length) return;
    const counted = new Set(
      (item.history ?? [])
        .filter((part) => part.rev === rev)
        .map((part) => part.file),
    );
    return item.files.find((name) => name !== card.chat && !counted.has(name));
  }

  function schedule(delay = 150) {
    if (stopped || !ready || busy || !queue.size) return;
    busy = true;
    timer = setTimeout(() => {
      if (globalThis.requestIdleCallback) {
        idle = globalThis.requestIdleCallback(step, { timeout: 2000 });
      } else void step();
    }, delay);
  }

  async function step() {
    if (stopped) return;
    if (!isVisible() || context().isGenerating?.()) {
      busy = false;
      schedule(2000);
      return;
    }
    const id = queue.values().next().value;
    queue.delete(id);
    try {
      const card = context().characters?.find((entry) => entry?.avatar === id);
      if (card && !knownEmpty(card)) await fill(card);
    } catch {
      // A missing or offline file must not prevent opening another card.
    } finally {
      busy = false;
      schedule();
    }
  }

  function enqueue(cards) {
    for (const card of cards) {
      if (!card?.avatar || knownEmpty(card)) continue;
      const row = rows.get(card.avatar);
      const rev = revision(card);
      if (
        row?.statsRevision !== rev ||
        row?.listRevision !== rev ||
        pendingVolume(card, row, rev)
      )
        queue.add(card.avatar);
    }
    schedule();
  }

  async function start() {
    try {
      for (const row of (await db?.all("wordCache")) || []) {
        if (!row.key?.startsWith(prefix)) continue;
        const id = row.key.slice(prefix.length);
        rows.set(id, { ...row, ...rows.get(id) });
      }
    } catch {
      storageWarning();
    }
    if (stopped) return;
    ready = true;
    live();
    changed();
    enqueue(
      [...(context().characters || [])]
        .filter(Boolean)
        .sort((a, b) => Number(b.date_last_chat) - Number(a.date_last_chat)),
    );
  }

  function destroy() {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(repaint);
    globalThis.cancelIdleCallback?.(idle);
    queue.clear();
    rows.clear();
  }

  return { start, live, summary, files, enqueue, destroy };
}
