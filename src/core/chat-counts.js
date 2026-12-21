// One Han character or kana counts as one 字. In space-separated languages,
// count words and numbers. Count the selected swipe, never the alternatives.
const word =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])[\p{L}\p{M}\p{N}])+/gu;

export function plainText(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(
      /[【\[]\s*(?:状态栏?|面板)开始\s*[】\]][\s\S]*?(?:[【\[]\s*(?:状态栏?|面板)结束\s*[】\]]|$)/g,
      " ",
    )
    .replace(
      /(?:\x60{3}|~~~)\s*(?:html?|css|js|javascript|typescript|tsx?|jsx|vue|xml|svg|json)\b[\s\S]*?(?:\x60{3}|~~~|$)/gi,
      " ",
    )
    .replace(
      /<(think|thinking|cot|reasoning|analysis|style|script|iframe|details|status[-_]?bar|status|table|pre|code|svg|head|html|template|updatevariable|variableupdate)\b[^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi,
      " ",
    )
    .replace(
      /<(div|section|aside)\b[^<>]*(?:class|id)\s*=\s*["'][^"']*status[-_]?bar[^"']*["'][^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi,
      " ",
    )
    .replace(
      /<!--[\s\S]*?(?:-->|$)|<!doctype[^<>]*>|<\/?[a-z][^<>]*>|!\[[^\]]*\]\([^)]*\)|&(?:nbsp|ensp|emsp);/gi,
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
  const ms = Number(value) || Date.parse(value) || Number(ctx.timestampToMoment?.(value));
  return ms > 0 && ms <= 8.64e15 ? ms : 0;
}

function enabled(value) {
  return value === true || value === "true" || value === 1 || value === "1";
}

function hidden(row) {
  return (
    enabled(row.is_system) ||
    enabled(row.hidden) ||
    enabled(row.is_hidden) ||
    enabled(row.isHidden) ||
    enabled(row.extra?.hidden) ||
    enabled(row.extra?.is_hidden) ||
    enabled(row.extra?.isHidden)
  );
}

function tokenNumber(value) {
  if (typeof value === "string" && /^\d+$/.test(value)) value = Number(value);
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

// Never annotate a host message or store it in IDB. A changed message gets
// a new memo entry, so late tokenizer results stay with the old text.
export function createCounter() {
  const memo = new WeakMap();
  return (messages, ctx, excludeGreeting = false, missing = []) => {
    let words = 0,
      quote = "",
      floors = 0,
      time = 0,
      tokens = 0;
    let first = true;
    for (const row of messages) {
      if (typeof row?.mes !== "string") continue; // JSONL header
      const skip = first && excludeGreeting && !enabled(row.is_user);
      first = false;
      if (skip || hidden(row)) continue;
      const reasoning = typeof row.extra?.reasoning === "string" ? row.extra.reasoning : "";
      const native = tokenNumber(row.extra?.token_count) ?? tokenNumber(row.token_count);
      let entry = memo.get(row);
      if (entry?.mes !== row.mes || entry.reasoning !== reasoning) {
        const text = plainText(row.mes);
        // ST's editor changes mes in place without clearing the old token
        // field. Recount only if the old value survived a change to that text.
        const stale = entry && entry.swipe === row.swipe_id && entry.native === native;
        entry = {
          mes: row.mes,
          reasoning,
          native,
          stale,
          swipe: row.swipe_id,
          words: text.match(word)?.length || 0,
          quote: lastLine(text),
          fallback: null,
        };
        memo.set(row, entry);
      }
      if (entry.native !== native) {
        entry.stale = false;
        entry.native = native;
      }
      if (!entry.quote) continue;
      floors++;
      words += entry.words;
      quote = entry.quote;
      if (row.send_date) time = row.send_date;
      const value = (entry.stale ? null : native) ?? entry.fallback;
      if (value == null) missing.push(entry);
      else tokens += value;
    }
    return { words, floors, quote, time: timestamp(time, ctx), tokens: missing.length ? null : tokens };
  };
}

// Match SillyTavern's message-token backfill. Feed the original message,
// not display markup or a word-count estimate. Process one request at a
// time across live and background jobs. Yield even if the host cache is hot.
export function createTokenizer() {
  let tail = Promise.resolve();
  return async (pending, ctx, valid) => {
    if (!ctx.getTokenCountAsync) return false;
    let batch = 0;
    for (const entry of pending) {
      if (!valid()) return false;
      tail = tail.then(async () => {
        if (entry.fallback != null || !valid()) return;
        let timeout;
        try {
          const value = await Promise.race([
            ctx.getTokenCountAsync(entry.reasoning + entry.mes, 0),
            new Promise((resolve) => {
              timeout = setTimeout(() => resolve(null), 8000);
            }),
          ]);
          entry.fallback = tokenNumber(value);
        } catch {
          // A disconnected token service leaves an unknown total.
        } finally {
          clearTimeout(timeout);
        }
      });
      await tail;
      if (entry.fallback == null) return false;
      if (++batch % 8 === 0) await new Promise((resolve) => setTimeout(resolve, 16));
    }
    return valid();
  };
}
