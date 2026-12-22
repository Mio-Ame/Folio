// Novel exporter reusing content-purifier.js and chapter-parser.js.
// Outputs clean TXT, Markdown, and standards-compliant EPUB (via fflate zipSync).
import { zipSync, strToU8 } from "fflate";
import { isCountableMessage, purifyText } from "../../core/content-purifier.js";
import { parseChapters } from "../../core/chapter-parser.js";

function xmlEsc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildNovelData({ title = "未命名故事", author = "Folio", messages = [], excludeGreeting = false, stripOoc = true } = {}) {
  const chaptersMeta = parseChapters(messages);
  const chapterStarts = new Map(chaptersMeta.map((c) => [c.floorIndex, c]));
  const chapters = [];
  let current = { title: "第一章", items: [] };
  let first = true;

  for (let i = 0; i < messages.length; i++) {
    const row = messages[i];
    if (typeof row?.mes !== "string") continue;
    const skip = first && excludeGreeting && !row.is_user;
    first = false;
    if (skip || !isCountableMessage(row)) continue;

    if (chapterStarts.has(i)) {
      if (current.items.length) chapters.push(current);
      current = { title: chapterStarts.get(i).title || `第 ${chapters.length + 1} 章`, items: [] };
    }
    const text = purifyText(row.mes, {
      stripThink: true,
      stripStatusBlocks: true,
      stripCodeBlocks: true,
      stripOoc,
      stripMarkdown: true,
      keepParagraphs: true,
    });
    if (!text) continue;
    current.items.push({
      floor: i,
      speaker: row.is_user ? "我" : row.name || title,
      text,
    });
  }
  if (current.items.length) chapters.push(current);
  if (!chapters.length) chapters.push({ title: "正文", items: [] });

  return { title, author, chapters, exportedAt: new Date().toISOString() };
}

export function exportTXT(data) {
  const lines = [`《${data.title}》`, `作者：${data.author}`, ""];
  for (const ch of data.chapters) {
    lines.push(`=== ${ch.title} ===`, "");
    for (const item of ch.items) {
      lines.push(`[${item.speaker}]`, item.text, "");
    }
  }
  return lines.join("\n");
}

export function exportMarkdown(data) {
  const lines = [`# ${data.title}`, "", `> 作者：${data.author}`, ""];
  for (const ch of data.chapters) {
    lines.push(`## ${ch.title}`, "");
    for (const item of ch.items) {
      lines.push(`**${item.speaker}**`, "", item.text, "");
    }
  }
  return lines.join("\n");
}

export function exportEPUBBytes(data) {
  const bookId = `urn:uuid:st-folio-${Date.now().toString(16)}`;
  const files = {
    // EPUB spec requires mimetype to be stored uncompressed first.
    mimetype: [strToU8("application/epub+zip"), { level: 0 }],
    "META-INF/container.xml": strToU8(
      `<?xml version="1.0" encoding="UTF-8"?>` +
        `<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">` +
        `<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>` +
        `</container>`,
    ),
    "OEBPS/style.css": strToU8(
      `body{font-family:serif;line-height:1.75;padding:1em}h1,h2{page-break-after:avoid}.sp{font-weight:bold;margin-top:1em}`,
    ),
  };

  const manifestItems = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
  const spineItems = [];
  const navLinks = [];
  const ncxPoints = [];

  data.chapters.forEach((ch, idx) => {
    const id = `ch${idx + 1}`;
    const href = `${id}.xhtml`;
    manifestItems.push(`<item id="${id}" href="${href}" media-type="application/xhtml+xml"/>`);
    spineItems.push(`<itemref idref="${id}"/>`);
    navLinks.push(`<li><a href="${href}">${xmlEsc(ch.title)}</a></li>`);
    ncxPoints.push(
      `<navPoint id="np${idx + 1}" playOrder="${idx + 1}"><navLabel><text>${xmlEsc(ch.title)}</text></navLabel><content src="${href}"/></navPoint>`,
    );

    const body = ch.items
      .map(
        (it) =>
          `<p class="sp">${xmlEsc(it.speaker)}</p>` +
          it.text
            .split(/\n+/)
            .map((p) => `<p>${xmlEsc(p)}</p>`)
            .join(""),
      )
      .join("\n");

    files[`OEBPS/${href}`] = strToU8(
      `<?xml version="1.0" encoding="UTF-8"?>` +
        `<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xml:lang="zh-CN">` +
        `<head><meta charset="utf-8"/><title>${xmlEsc(ch.title)}</title><link rel="stylesheet" href="style.css"/></head>` +
        `<body><h2>${xmlEsc(ch.title)}</h2>${body}</body></html>`,
    );
  });

  files["OEBPS/nav.xhtml"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?>` +
      `<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN">` +
      `<head><meta charset="utf-8"/><title>目录</title></head>` +
      `<body><nav epub:type="toc"><h1>目录</h1><ol>${navLinks.join("")}</ol></nav></body></html>`,
  );

  files["OEBPS/toc.ncx"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?>` +
      `<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">` +
      `<head><meta name="dtb:uid" content="${bookId}"/></head>` +
      `<docTitle><text>${xmlEsc(data.title)}</text></docTitle>` +
      `<navMap>${ncxPoints.join("")}</navMap></ncx>`,
  );

  files["OEBPS/content.opf"] = strToU8(
    `<?xml version="1.0" encoding="UTF-8"?>` +
      `<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">` +
      `<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">` +
      `<dc:identifier id="uid">${bookId}</dc:identifier>` +
      `<dc:title>${xmlEsc(data.title)}</dc:title>` +
      `<dc:creator>${xmlEsc(data.author)}</dc:creator>` +
      `<dc:language>zh-CN</dc:language>` +
      `<meta property="dcterms:modified">${data.exportedAt.replace(/\.\d+Z$/, "Z")}</meta>` +
      `</metadata><manifest>${manifestItems.join("")}</manifest>` +
      `<spine toc="ncx">${spineItems.join("")}</spine></package>`,
  );

  return zipSync(files);
}
