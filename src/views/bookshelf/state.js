export const defaults = {
  view: 0,
  stand: 1,
  sort: 0,
  cols: 3,
  wide: 5,
  radius: 8,
  badge: true,
  words: true,
  excludeGreeting: false,
  compact: false,
  cards: true,
  gap: 12,
  margin: 0,
  lines: true,
  paged: true,
  pageSize: 24,
};

export const ranges = {
  view: [0, 3],
  stand: [0, 3],
  sort: [0, 3],
  cols: [2, 4],
  wide: [3, 8],
  radius: [0, 24],
  gap: [0, 32],
  margin: [0, 24],
  pageSize: [0, 60],
};

export function preferences(stored) {
  const result = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    const n = stored?.[key];
    if (typeof fallback === "boolean" && typeof n === "boolean")
      result[key] = n;
    if (ranges[key] && Number.isInteger(n)) {
      const [min, max] = ranges[key];
      result[key] = Math.min(max, Math.max(min, n));
    }
  }
  return result;
}

export const children = (folders, id) =>
  folders.filter((f) => f.parent === id).sort((a, b) => a.order - b.order);

export function trail(folders, current) {
  const parents = new Map(folders.map((f) => [f.id, f]));
  const chain = [];
  while (parents.has(current)) {
    const f = parents.get(current);
    chain.unshift(f);
    parents.delete(current);
    current = f.parent;
  }
  return chain;
}

export function move(items, from, to) {
  const copy = items.slice();
  const i = copy.indexOf(from),
    j = copy.indexOf(to);
  if (i >= 0 && j >= 0) copy.splice(j, 0, ...copy.splice(i, 1));
  return copy;
}

export function customOrder(books, custom) {
  const ids = new Set(books.map((b) => b.id));
  const sorted = custom.filter((id) => ids.delete(id));
  return [...sorted, ...ids];
}

export const recent = (a, b) => (b.time || 0) - (a.time || 0);

export function filterBooks(books, state, custom, folder) {
  const query = state.query.trim().toLocaleLowerCase();
  const inFolder = folder && new Set(folder.members);
  const filtered = books.filter((b) => {
    if (state.current === "fav" && !b.fav) return false;
    if (inFolder && !inFolder.has(b.id)) return false;
    if (state.tag && !b.tags.includes(state.tag)) return false;
    if (!query) return true;
    return [b.name, b.author, b.file, ...b.files].some(
      (v) => v && v.toLocaleLowerCase().includes(query),
    );
  });
  switch (state.prefs.sort) {
    case 1:
      return filtered.sort((a, b) => (b.words ?? -1) - (a.words ?? -1));
    case 2: {
      const collator = new Intl.Collator("zh-CN", { numeric: true });
      return filtered.sort((a, b) => collator.compare(a.name, b.name));
    }
    case 3: {
      const rank = new Map(custom.map((id, i) => [id, i]));
      return filtered.sort(
        (a, b) => (rank.get(a.id) ?? rank.size) - (rank.get(b.id) ?? rank.size),
      );
    }
    default:
      return filtered.sort(recent);
  }
}

export function spineWidth({ words, floors }) {
  const count = words ?? (floors || 0) * 400;
  return count < 10000 ? 28 : count < 50000 ? 36 : count < 200000 ? 46 : 56;
}

// Keep all geometry independent of the DOM so even a cold jump to a distant
// row needs only the images and elements inside the new viewport.
export function layout(books, prefs, width, narrow) {
  const boxes = [];
  const { view, gap, compact } = prefs;
  if (view === 3) {
    let row,
      used = 0;
    for (const book of books) {
      const size = spineWidth(book);
      if (!row || used + size > width - 32) {
        row = { y: boxes.length * 258, h: 218, w: width, x: 0, books: [] };
        boxes.push(row);
        used = 0;
      }
      used += size;
      row.books.push(book);
    }
  } else if (view === 2) {
    const h = compact ? 108 : narrow ? 148 : 164;
    books.forEach((book, i) =>
      boxes.push({ y: i * (h + gap), h, w: width, x: 0, book }),
    );
  } else {
    const cols = narrow ? prefs.cols : prefs.wide;
    const space = narrow ? 10 : 18;
    const w = (width - (cols - 1) * space) / cols;
    const bottom = Array(cols).fill(0);
    books.forEach((book, i) => {
      const y = Math.min(...bottom),
        col = bottom.indexOf(y);
      const ratio = view === 1 ? [1, 4 / 3, 7 / 4][i % 3] : 4 / 3;
      const art = Math.round(w * ratio);
      const h = art + 57;
      boxes.push({ x: col * (w + space), y, w, h, art, book });
      bottom[col] += h + (narrow ? 16 : 24);
    });
  }
  let height = 0,
    tallest = 0;
  for (const { y, h } of boxes) {
    height = Math.max(height, y + h);
    tallest = Math.max(tallest, h);
  }
  return { boxes, height, tallest };
}

export function visible({ boxes, tallest }, start, end) {
  let lo = 0,
    hi = boxes.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (boxes[mid].y + tallest < start) lo = mid + 1;
    else hi = mid;
  }
  const visible = [];
  for (let i = lo; i < boxes.length && boxes[i].y <= end; i++)
    if (boxes[i].y + boxes[i].h >= start) visible.push(i);
  return visible;
}
