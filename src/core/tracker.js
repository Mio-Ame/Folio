// Pure active reading/chat session tracker persisted to FolioDB.sessions.
const IDLE_CAP_MS = 2 * 60 * 1000;
const MIN_TICK_MS = 1000;

export function dateKey(ms = Date.now()) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function monthKey(ms = Date.now()) {
  return dateKey(ms).slice(0, 7);
}

function shortDayLabel(isoDate) {
  const [, m, d] = isoDate.split("-");
  return `${Number(m)}/${Number(d)}`;
}

function addDays(isoDate, delta) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return dateKey(dt.getTime());
}

export function createTracker({ db, onUpdate = () => {} } = {}) {
  const days = new Map(); // id = YYYY-MM-DD -> { id, ms, words, chars: { [id]: ms } }
  let lastTickAt = 0;
  let lastCharId = null;
  let loaded = false;
  let persistTimer = 0;

  function ensureDay(key) {
    let rec = days.get(key);
    if (!rec) {
      rec = { id: key, ms: 0, words: 0, chars: {} };
      days.set(key, rec);
    }
    return rec;
  }

  function schedulePersist(rec) {
    if (!db) return;
    clearTimeout(persistTimer);
    persistTimer = setTimeout(() => {
      db.put("sessions", structuredClone(rec)).catch(() => {});
    }, 800);
  }

  async function start() {
    if (!db) {
      loaded = true;
      return;
    }
    try {
      const all = await db.all("sessions");
      for (const row of all || []) {
        if (row?.id && /^\d{4}-\d{2}-\d{2}$/.test(row.id)) {
          days.set(row.id, {
            id: row.id,
            ms: Number(row.ms) || 0,
            words: Number(row.words) || 0,
            chars: row.chars && typeof row.chars === "object" ? { ...row.chars } : {},
          });
        }
      }
    } catch {
      // Keep tracker functional in memory if DB read fails.
    }
    loaded = true;
    onUpdate();
  }

  function tick(charId, now = Date.now()) {
    if (!charId) {
      lastTickAt = 0;
      lastCharId = null;
      return 0;
    }
    let added = 0;
    if (lastTickAt > 0 && lastCharId === charId && now > lastTickAt) {
      const delta = now - lastTickAt;
      if (delta >= MIN_TICK_MS && delta <= IDLE_CAP_MS) {
        const key = dateKey(now);
        const rec = ensureDay(key);
        rec.ms += delta;
        rec.chars[charId] = (rec.chars[charId] || 0) + delta;
        added = delta;
        schedulePersist(rec);
      }
    }
    lastTickAt = now;
    lastCharId = charId;
    return added;
  }

  function recordWords(delta, now = Date.now()) {
    const n = Number(delta);
    if (!Number.isFinite(n) || n <= 0) return;
    const rec = ensureDay(dateKey(now));
    rec.words += Math.round(n);
    schedulePersist(rec);
  }

  function resetIdle() {
    lastTickAt = 0;
    lastCharId = null;
  }

  function charMinutes(charId) {
    let total = 0;
    for (const rec of days.values()) {
      total += Number(rec.chars?.[charId]) || 0;
    }
    return Math.round(total / 60000);
  }

  function summary(now = Date.now(), fallbackTotalWords = 0) {
    const today = dateKey(now);
    const curMonth = monthKey(now);
    const curYear = today.slice(0, 4);
    const todayRec = days.get(today);
    const todayMinutes = Math.round((todayRec?.ms || 0) / 60000);

    // Streak: consecutive days ending today (or yesterday if today has no activity yet).
    let streakDays = 0;
    let cursor = today;
    const activeDay = (k) => {
      const r = days.get(k);
      return r && (r.ms > 0 || r.words > 0);
    };
    if (!activeDay(cursor)) cursor = addDays(cursor, -1);
    while (activeDay(cursor) && streakDays < 3650) {
      streakDays++;
      cursor = addDays(cursor, -1);
    }

    let monthWords = 0;
    let yearMinutes = 0;
    let yearWords = 0;
    let activeDaysCount = 0;
    let peakDay = { id: today, minutes: 0, words: 0 };
    for (const rec of days.values()) {
      const mins = Math.round((rec.ms || 0) / 60000);
      if (rec.id.startsWith(curMonth)) monthWords += rec.words || 0;
      if (rec.id.startsWith(curYear)) {
        yearMinutes += mins;
        yearWords += rec.words || 0;
        if (rec.ms > 0 || rec.words > 0) activeDaysCount++;
        if (mins > peakDay.minutes || (mins === peakDay.minutes && rec.words > peakDay.words)) {
          peakDay = { id: rec.id, minutes: mins, words: rec.words || 0 };
        }
      }
    }
    if (monthWords === 0 && fallbackTotalWords > 0) {
      monthWords = fallbackTotalWords;
    }

    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const k = addDays(today, -i);
      const r = days.get(k);
      last7Days.push({
        date: k,
        label: shortDayLabel(k),
        minutes: Math.round((r?.ms || 0) / 60000),
        words: r?.words || 0,
      });
    }

    return {
      loaded,
      todayMinutes,
      streakDays,
      monthWords,
      last7Days,
      annualSummary: {
        year: curYear,
        activeDaysCount,
        totalMinutes: yearMinutes,
        totalWords: yearWords || fallbackTotalWords,
        peakDay,
      },
    };
  }

  function destroy() {
    clearTimeout(persistTimer);
    resetIdle();
  }

  return { start, tick, recordWords, resetIdle, charMinutes, summary, destroy };
}
