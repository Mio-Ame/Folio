import { createCounter, createTokenizer, timestamp } from "./chat-counts.js";
export { createCounter, plainText } from "./chat-counts.js";

// v1 stored combined / unfiltered values and cannot be upgraded in place.
const prefix = "shelf:2:";
const revision = (card) => JSON.stringify([card.date_last_chat, card.chat_size]);
const empty = (card) => card.chat_size != null && Number(card.chat_size) === 0 && !card.date_last_chat;
const selected = (ctx) => !ctx.groupId && ctx.characters?.[ctx.characterId]?.avatar;
const partOf = (row, file) => row?.parts?.find((part) => part.file === file);

function totals(row, file, noChats, ctx, date) {
  const current = partOf(row, file);
  const fallback = noChats ? 0 : null;
  const files = [...new Set([file, ...(row?.files || [])].filter(Boolean))];
  let fileCount = noChats ? Number(!!current) : null;
  if (row?.files) fileCount = current ? files.length : row.files.length;
  const countedFiles = row?.parts?.length || 0;
  const complete = countedFiles === fileCount;
  const total = (field) =>
    complete
      ? (row?.parts || []).reduce(
          (sum, part) => (sum == null || part[field] == null ? null : sum + part[field]),
          0,
        )
      : null;
  return {
    files,
    fileCount,
    countedFiles,
    words: current?.words ?? fallback,
    floors: current?.floors ?? fallback,
    tokens: current ? current.tokens : fallback,
    allWords: total("words"),
    allFloors: total("floors"),
    allTokens: total("tokens"),
    time: Math.max(timestamp(date, ctx), current?.time || 0),
    quote: current?.quote || "",
  };
}

export function createWordCache({
  context,
  db,
  read,
  changed,
  notify,
  isVisible,
  excludeGreeting = () => false,
}) {
  const rows = new Map();
  const listing = new Map();
  const queue = new Set();
  const retryTokens = new Set();
  const tokenize = createTokenizer();
  let indexingTokens = false,
    failedTokens = new WeakSet();
  let counter = createCounter();
  let stopped = false,
    ready = false,
    busy = false,
    warned = false;
  let timer, idle, repaint, liveTimer, liveJob, mode, tokenizer;

  function storageWarning() {
    if (warned || stopped) return;
    warned = true;
    notify?.("字数缓存不可用，本次仅在内存中更新。");
  }

  function save(id, update, immediate = false) {
    if (stopped) return;
    const row = { ...rows.get(id), key: prefix + id, mode, ...update };
    rows.set(id, row);
    if (db) db.put("wordCache", row).catch(storageWarning);
    if (immediate) changed();
    else if (!repaint)
      repaint = setTimeout(() => {
        repaint = undefined;
        changed();
      }, 600);
  }

  // One entry per filename, regardless of whether it is currently selected.
  // A switch to a branch updates that entry, never adds a second copy.
  function savePart(card, part, live) {
    const id = card.avatar;
    const previous = rows.get(id);
    const stamp = revision(card);
    const before = partOf(previous, part.file);
    if (before && previous.stamp === stamp && Object.keys(part).every((key) => before[key] === part[key]))
      return before;
    const parts = (previous?.parts || [])
      .filter((entry) => entry.file !== part.file)
      .map((entry) => (entry.quote && entry.file !== card.chat ? { ...entry, quote: "" } : entry));
    parts.push(part);
    save(id, { parts, stamp }, live);
    return part;
  }

  function available() {
    return !stopped && isVisible() && !context().isGenerating?.();
  }

  function measure(card, file, messages, ctx, live) {
    const id = card.avatar;
    const pending = [];
    const exclude = excludeGreeting();
    const stats = counter(messages, ctx, exclude, pending);
    if (card.chat !== file) stats.quote = "";
    const part = savePart(card, { file, ...stats }, live);
    if (!pending.length || !ctx.getTokenCountAsync) return;

    const job = {};
    if (live) liveJob = job;
    const valid = () =>
      !stopped &&
      isVisible() &&
      !ctx.isGenerating?.() &&
      partOf(rows.get(id), file) === part &&
      (!live || liveJob === job);
    async function fillTokens() {
      if (!(await tokenize(pending, ctx, valid)) || !valid()) {
        if (valid()) failedTokens.add(part);
        return;
      }
      const now = context();
      const active = selected(now) === id && now.characters[now.characterId]?.chat === file;
      if (live !== active) return;
      const { tokens } = counter(messages, ctx, exclude);
      if (tokens != null) savePart(card, { ...part, tokens }, live);
    }
    if (live) liveTimer = setTimeout(fillTokens, 60);
    else if (indexingTokens) retryTokens.add(id);
    else {
      // Never let a long token backfill block other books' file lists or
      // word counts. Retain at most one historical transcript at a time.
      indexingTokens = true;
      void fillTokens().finally(() => {
        indexingTokens = false;
        if (pendingTokens(card)) retryTokens.add(id);
        schedule();
      });
    }
  }

  function live() {
    clearTimeout(liveTimer);
    liveJob = null;
    const ctx = context();
    const card = ctx.characters?.[ctx.characterId];
    if (stopped || ctx.groupId || !card?.avatar || !card.chat || !Array.isArray(ctx.chat)) return;
    measure(card, card.chat, ctx.chat, ctx, true);
  }

  function summary(card, ctx) {
    return totals(rows.get(card.avatar), card.chat, empty(card), ctx, card.date_last_chat);
  }

  async function list(card) {
    const id = card.avatar;
    const data = await read("/api/characters/chats", { avatar_url: id, simple: true });
    if (!data || typeof data !== "object" || data.error) {
      if (empty(card)) return [];
      throw new Error("未能读取存档列表，请重试。");
    }
    const files = [
      ...new Set(
        Object.values(data)
          .map((entry) => entry?.file_id || entry?.file_name?.replace(/\.jsonl$/i, ""))
          .filter((file) => typeof file === "string" && file),
      ),
    ];
    const previous = rows.get(id);
    if (previous?.files?.length !== files.length || files.some((file, i) => previous.files[i] !== file)) {
      const parts = (previous?.parts || []).filter(
        (part) => files.includes(part.file) || (part.file === card.chat && selected(context()) === id),
      );
      save(id, { files, parts, stamp: revision(card) });
      if (pendingFile(card)) queue.add(id);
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

  function pendingFile(card) {
    const row = rows.get(card.avatar);
    if (!row?.files) return;
    const indexed = new Set(row.parts?.map((part) => part.file));
    if (row.files.includes(card.chat) && !indexed.has(card.chat) && selected(context()) !== card.avatar)
      return card.chat;
    return row.files.find((name) => name !== card.chat && !indexed.has(name));
  }

  function pendingTokens(card) {
    const ctx = context();
    if (!ctx.getTokenCountAsync) return;
    const row = rows.get(card.avatar);
    const current = selected(ctx) === card.avatar ? card.chat : null;
    return row?.parts?.find(
      (part) =>
        part.file !== current &&
        part.tokens == null &&
        row.files?.includes(part.file) &&
        !failedTokens.has(part),
    )?.file;
  }

  async function fill(card, tokensOnly) {
    const id = card.avatar;
    const stamp = revision(card);
    if (!rows.get(id)?.files) await files(card);
    const file = tokensOnly ? pendingTokens(card) : pendingFile(card);
    if (stopped || !file || revision(card) !== stamp) return;
    const item = rows.get(id);
    const messages = await read("/api/chats/get", {
      ch_name: card.name,
      file_name: file,
      avatar_url: id,
    });
    if (stopped || !Array.isArray(messages)) return;
    // Listing changes, a setting change or a live edit can overtake a read.
    if (rows.get(id) !== item || revision(card) !== stamp) {
      queue.add(id);
      return;
    }
    measure(card, file, messages, context(), false);
    if (pendingFile(card)) queue.add(id);
  }

  function schedule(delay = 150) {
    if (stopped || !ready || busy || (!queue.size && (indexingTokens || !retryTokens.size))) return;
    busy = true;
    timer = setTimeout(() => {
      if (globalThis.requestIdleCallback) {
        idle = globalThis.requestIdleCallback(step, { timeout: 2000 });
      } else void step();
    }, delay);
  }

  async function step() {
    if (stopped) return;
    if (!available()) {
      busy = false;
      schedule(2000);
      return;
    }
    const jobs = queue.size ? queue : retryTokens;
    const id = jobs.values().next().value;
    jobs.delete(id);
    try {
      const card = context().characters?.find((entry) => entry?.avatar === id);
      if (card && !empty(card)) await fill(card, jobs === retryTokens);
    } catch {
      // Keep a failed or missing volume unknown instead of recording zero.
    } finally {
      busy = false;
      schedule();
    }
  }

  function enqueue(cards) {
    const current = selected(context());
    for (const card of cards) {
      const id = card?.avatar;
      if (!id) continue;
      const row = rows.get(id);
      if (row && current !== id && row.stamp !== revision(card)) rows.delete(id);
      if (!empty(card) && (!rows.get(id)?.files || pendingFile(card))) queue.add(id);
      if (row?.parts?.some((part) => part.tokens == null) && pendingTokens(card)) retryTokens.add(id);
    }
    schedule();
  }

  function refresh() {
    if (!ready || stopped) return;
    const ctx = context();
    let tokenizerModel;
    try {
      tokenizerModel = ctx.getTokenizerModel?.();
    } catch {
      // Some hosts have no model until a connection is configured.
    }
    const model = JSON.stringify([ctx.mainApi, ctx.powerUserSettings?.tokenizer, tokenizerModel]);
    const next = JSON.stringify([excludeGreeting(), model]);
    failedTokens = new WeakSet();
    if (tokenizer !== model) {
      counter = createCounter();
      tokenizer = model;
    }
    if (next !== mode) {
      mode = next;
      for (const [id, row] of rows) {
        if (row.mode !== mode) rows.set(id, { ...row, mode, parts: [] });
      }
    }
    live();
    changed();
    enqueue(
      [...(ctx.characters || [])]
        .filter(Boolean)
        .sort((a, b) => Number(b.date_last_chat) - Number(a.date_last_chat)),
    );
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
    for (const card of context().characters || []) {
      const row = rows.get(card?.avatar);
      if (row && row.stamp !== revision(card)) rows.delete(card.avatar);
    }
    ready = true;
    refresh();
  }

  function refreshActive() {
    if (!ready || stopped) return;
    live();
    changed();
  }

  function destroy() {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(repaint);
    clearTimeout(liveTimer);
    globalThis.cancelIdleCallback?.(idle);
    queue.clear();
    retryTokens.clear();
    rows.clear();
  }

  return { start, refresh, refreshActive, live, summary, files, enqueue, destroy };
}
