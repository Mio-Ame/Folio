import test from "node:test";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "fflate";
import { resolveSlots, setSlotOverride, resetSlotToTheme } from "../src/theme/slot-registry.js";
import { buildTypographyCSS } from "../src/theme/typography-engine.js";
import {
  exportThemePackage,
  parseThemePackage,
  encodeShareCode,
  decodeShareCode,
  sliceVirtualThemeList,
} from "../src/theme/package-io.js";
import { redactText, normalizeKeywords } from "../src/modules/excerpt-studio/redactor.js";
import {
  buildNovelData,
  exportTXT,
  exportMarkdown,
  exportEPUBBytes,
} from "../src/modules/excerpt-studio/exporter.js";
import { computeWriteStrategy, diffCards } from "../src/modules/wo-advanced/diff-migrate.js";
import { createStitchDraft } from "../src/modules/wo-advanced/stitch.js";
import { safeRebindAndDelete } from "../src/modules/wo-advanced/dedupe.js";
import {
  classifyImport,
  auditBeautyConflicts,
  mergeRecordsWithTombstones,
} from "../src/core/smart-importer.js";

test("theme slots, typography whitelist exemption, package round-trip, and virtual slice", () => {
  const settings = { themeId: "paper", material: "liquid", slots: {} };
  setSlotOverride(settings, "typography", { size: 17, lineHeight: 1.85 });
  const resolved = resolveSlots("paper", settings.slots);
  assert.equal(resolved.slots.typography.source, "override");
  assert.equal(resolved.slots.typography.value.size, 17);

  const css = buildTypographyCSS(resolved.slots.typography.value, "#286998");
  assert.match(css, /:not\(iframe \*, details \*, table \*, \[style\]/);
  assert.doesNotMatch(css, /!important/);

  const pkg = exportThemePackage({
    settings,
    name: "雾蓝纸页",
    author: "测试作者",
    license: "CC-BY",
  });
  const parsed = parseThemePackage(JSON.stringify(pkg));
  assert.equal(parsed.name, "雾蓝纸页");
  assert.equal(parsed.authorCard.author, "测试作者");

  const code = encodeShareCode(settings);
  assert.ok(code.startsWith("FL2:"));
  const decoded = decodeShareCode(code);
  assert.equal(decoded.slots.typography.value.size, 17);

  resetSlotToTheme(settings, "typography");
  assert.equal(resolveSlots("paper", settings.slots).slots.typography.source, "theme");

  const many = Array.from({ length: 2400 }, (_, i) => ({ id: "t" + i }));
  const win = sliceVirtualThemeList(many, 640, 320, 64, 2);
  assert.ok(win.slice.length < 20);
  assert.equal(win.totalHeight, 2400 * 64);
});

test("excerpt redactor and TXT/Markdown/EPUB exporters work cleanly", () => {
  const red = redactText("小林走进了旧书店，密码是秘密词。", {
    userName: "小林",
    alias: "【我】",
    keywords: normalizeKeywords("秘密词, 其他"),
  });
  assert.doesNotMatch(red, /小林|秘密词/);
  assert.match(red, /【我】/);

  const data = buildNovelData({
    title: "雨夜书店",
    author: "Folio",
    messages: [
      { chat_metadata: {} },
      { mes: "章节：相遇\n<think>思考</think>门铃轻响。", is_user: false },
      { mes: "晚安。", is_user: true },
    ],
  });
  assert.match(exportTXT(data), /雨夜书店/);
  assert.match(exportMarkdown(data), /## 相遇/);

  const epub = exportEPUBBytes(data);
  const unzipped = unzipSync(epub);
  assert.equal(strFromU8(unzipped.mimetype), "application/epub+zip");
  assert.ok(unzipped["META-INF/container.xml"]);
  assert.ok(unzipped["OEBPS/content.opf"]);
  assert.ok(unzipped["OEBPS/ch1.xhtml"]);
  assert.doesNotMatch(strFromU8(unzipped["OEBPS/ch1.xhtml"]), /思考/);
});

test("wo-advanced protects shared worldbooks, stitches in draft, and verifies rebind before delete", async () => {
  const exclusive = computeWriteStrategy({
    oldWorldName: "WB1",
    targetAvatar: "a.png",
    characters: [{ avatar: "a.png", name: "A", data: { extensions: { world: "WB1" } } }],
  });
  assert.equal(exclusive.mode, "overwrite-in-place");
  assert.equal(exclusive.canOverwrite, true);

  const shared = computeWriteStrategy({
    oldWorldName: "WB_SHARED",
    targetAvatar: "a.png",
    characters: [
      { avatar: "a.png", name: "A", data: { extensions: { world: "WB_SHARED" } } },
      { avatar: "b.png", name: "B", data: { extensions: { world: "WB_SHARED" } } },
    ],
  });
  assert.equal(shared.mode, "save-as-new");
  assert.equal(shared.canOverwrite, false);

  const diff = diffCards({
    oldCard: { data: { description: "old" } },
    newCard: { data: { description: "new" } },
    oldEntries: { "0": { comment: "A", content: "1" } },
    newEntries: { "0": { comment: "A", content: "2" }, "1": { comment: "B", content: "3" } },
  });
  assert.equal(diff.fieldChanges.length, 1);
  assert.equal(diff.worldbookDiff.modified.length, 1);
  assert.equal(diff.worldbookDiff.added.length, 1);

  const stitch = createStitchDraft(
    { name: "Left", entries: { "0": { comment: "L1", content: "x" } } },
    { name: "Right", entries: { "0": { comment: "R1", content: "y" } } },
  );
  stitch.addFromRight("0");
  assert.equal(stitch.isDirty(), true);
  assert.equal(Object.keys(stitch.buildPayload().data.entries).length, 2);

  let deleted = false;
  await assert.rejects(
    safeRebindAndDelete({
      oldName: "old",
      newName: "new",
      rebindFn: async () => false,
      deleteFn: async () => (deleted = true),
    }),
  );
  assert.equal(deleted, false);
});

test("smart-importer classifies files, audits conflicts, and merges tombstones", () => {
  assert.equal(classifyImport("x.folio-theme", {}).kind, "folio-theme");
  assert.equal(classifyImport("w.json", { entries: {} }).kind, "worldbook");
  const issues = auditBeautyConflicts("button { color: red !important; } #chat > .mes {} <style>");
  assert.ok(issues.some((i) => i.code === "global_important"));
  assert.ok(issues.some((i) => i.code === "strict_child_mes"));
  assert.ok(issues.some((i) => i.code === "unclosed_style"));

  const merged = mergeRecordsWithTombstones(
    [{ id: "1", updatedAt: 10, val: "old" }],
    [{ id: "1", updatedAt: 20, deleted: true }],
  );
  assert.equal(merged[0].deleted, true);
});
