import { test } from "node:test";
import assert from "node:assert/strict";
import {
  preferences,
  children,
  trail,
  move,
  customOrder,
  filterBooks,
  spineWidth,
  layout,
  visible,
} from "../src/views/bookshelf/state.js";

const books = Array.from({ length: 2000 }, (_, id) => ({
  id,
  name: "卡片" + id,
  time: id,
  tags: id % 2 ? ["幻想"] : [],
  fav: id % 3 === 0,
  words: id * 200,
  author: "Author" + id,
  file: "当前存档",
  files: ["backup-" + id + ".jsonl"],
}));
test("settings clamp imported values, ignore invalid types and unknown keys", () => {
  const prefs = preferences({
    radius: -3,
    view: 100,
    badge: "bad",
    custom: true,
  });
  assert.equal(prefs.radius, 0);
  assert.equal(prefs.view, 3);
  assert.equal(prefs.badge, true);
  assert.equal("custom" in prefs, false);
});
test("folder order, ancestor chains and cycles", () => {
  const folders = [
    { id: 1, parent: 0, order: 2 },
    { id: 2, parent: 0, order: 1 },
    { id: 3, parent: 1, order: 1 },
  ];
  assert.deepEqual(
    children(folders, 0).map((f) => f.id),
    [2, 1],
  );
  assert.deepEqual(
    trail(folders, 3).map((f) => f.id),
    [1, 3],
  );
  folders[0].parent = 3;
  assert.equal(trail(folders, 3).length, 2);
});
test("drag and drop preserves other entries, prunes duplicates and inserts new cards", () => {
  const ids = [1, 2, 3];
  assert.deepEqual(move(ids, 1, 3), [2, 3, 1]);
  assert.deepEqual(move(ids, 3, 1), [3, 1, 2]);
  assert.deepEqual(customOrder(books.slice(0, 4), [3, 2, 2, 7]), [3, 2, 0, 1]);
  assert.deepEqual(ids, [1, 2, 3]);
});
test("filter by favorites, tags, folder, author or historical save file", () => {
  const filter = (query, current = "fav") =>
    filterBooks(
      books,
      { current, tag: "幻想", query, prefs: preferences() },
      [],
      { members: [1, 2, 3, 6, 9] },
    ).map((b) => b.id);
  assert.deepEqual(filter(""), [9, 3]);
  assert.deepEqual(filter("  AUTHOR9 "), [9]);
  assert.deepEqual(filter("bAckup-3.jsonl"), [3]);
  assert.deepEqual(filter("卡片1", "all"), [1]);
});
test("spine thickness follows character counts, with floor fallback", () => {
  assert.deepEqual(
    [0, 9999, 10000, 50000, 200000].map((words) => spineWidth({ words })),
    [28, 28, 36, 46, 56],
  );
  assert.equal(spineWidth({ floors: 25 }), 36);
});
for (const view of [0, 1, 2, 3])
  test(
    "virtualized view " + view + " matches full scan across 2,000 cards",
    () => {
      for (const width of [288, 980]) {
        const geometry = layout(
          books,
          preferences({ view }),
          width,
          width === 288,
        );
        const { boxes, height } = geometry;
        assert.equal(
          boxes.flatMap((b) => b.books ?? [b.book]).length,
          books.length,
        );
        assert.ok(boxes.every((b) => b.x >= 0 && b.x + b.w <= width + 0.01));
        for (const start of [0, Math.floor(height / 2), height - 844]) {
          const end = start + 844;
          const hits = visible(geometry, start, end);
          assert.ok(hits.length > 0 && hits.length < 100);
          assert.deepEqual(
            hits,
            boxes.flatMap(({ y, h }, i) =>
              y + h >= start && y <= end ? [i] : [],
            ),
          );
        }
      }
    },
  );
