import {
  purifyText,
  isCountableMessage,
  countWords,
  extractQuote,
} from "./content-purifier.js";

// One Han character or kana counts as one 字. In space-separated languages,
// count words and numbers. Count the selected swipe, never the alternatives.
export function plainText(input) {
  return purifyText(input, {
    stripThink: true,
    stripStatusBlocks: true,
    stripCodeBlocks: true,
    stripOoc: false,
    stripMarkdown: false,
  });
}

export function timestamp(value, ctx) {
  if (!value) return 0;
  const ms = Number(value) || Date.parse(value) || Number(ctx.timestampToMoment?.(value));
  return ms > 0 && ms <= 8.64e15 ? ms : 0;
}

function enabled(value) {
  return value === true || value === "true" || value === 1 || value === "1";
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
      if (skip || !isCountableMessage(row)) continue;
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
          words: countWords(text),
          quote: extractQuote(row.mes, 150, { minSentenceLen: 0 }),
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
