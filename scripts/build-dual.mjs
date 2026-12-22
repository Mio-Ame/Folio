import "../build.mjs";
import "./check-file-size.mjs";
import { build } from "esbuild";
import {
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
  rmSync,
  readdirSync,
  existsSync,
} from "node:fs";
import { zipSync } from "fflate";

const parts = [
  "tokens",
  "shell",
  "modals",
  "home",
  "home-responsive",
  "shelf",
  "extras",
  "glass",
  "extension",
  "bookshelf",
  "reading",
  "workbenches",
  "palette",
];
const css = parts
  .map((x) => readFileSync("src/styles/" + x + ".css", "utf8"))
  .join("\n")
  .replace(/:root(\[data-fl-[^\]]+\])/g, ":host($1)")
  .replace(/url\(cards\.webp\)/g, "none")
  .replace(/url\((ink|banner)\.webp\)/g, "url(assets/$1.webp)");
writeFileSync("style.css", css);

rmSync("chunks", { recursive: true, force: true });
await build({
  entryPoints: { index: "src/extension.js" },
  outdir: ".",
  splitting: true,
  chunkNames: "chunks/[name]-[hash]",
  bundle: true,
  external: ["/script.js", "/scripts/*"],
  platform: "browser",
  format: "esm",
  target: ["safari16", "chrome105"],
  loader: { ".svg": "text", ".css": "text" },
  legalComments: "inline",
});

const root = "dist/st-folio";
rmSync(root, { recursive: true, force: true });
mkdirSync(root + "/assets", { recursive: true });
mkdirSync(root + "/chunks", { recursive: true });

for (const f of [
  "index.js",
  "style.css",
  "manifest.json",
  "README.md",
  "assets/ink.webp",
  "assets/banner.webp",
])
  copyFileSync(f, root + "/" + f);

const chunkFiles = existsSync("chunks")
  ? readdirSync("chunks").filter((f) => f.endsWith(".js"))
  : [];
for (const cf of chunkFiles) {
  copyFileSync("chunks/" + cf, root + "/chunks/" + cf);
}

copyFileSync("node_modules/@noble/hashes/LICENSE", root + "/LICENSE-hashes.txt");
copyFileSync("node_modules/@phosphor-icons/core/LICENSE", root + "/LICENSE-phosphor.txt");
copyFileSync("node_modules/fflate/LICENSE", root + "/LICENSE-fflate.txt");

const files = [
  "LICENSE-fflate.txt",
  "index.js",
  "style.css",
  "manifest.json",
  "README.md",
  "assets/ink.webp",
  "assets/banner.webp",
  "LICENSE-hashes.txt",
  "LICENSE-phosphor.txt",
  ...chunkFiles.map((f) => "chunks/" + f),
];
writeFileSync(
  "dist/st-folio.zip",
  zipSync(
    Object.fromEntries(files.map((f) => ["st-folio/" + f, readFileSync(root + "/" + f)])),
  ),
);
console.log(`Folio v2 extension built: dist/st-folio.zip (${chunkFiles.length} lazy chunks)`);
