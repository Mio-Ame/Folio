import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8");
const js = ["data", "shell", "library", "dialogs", "actions", "events"]
  .map((x) => read("preview/source/" + x + ".js"))
  .join("");
const scan = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .map((e) =>
      e.isDirectory()
        ? scan(dir + "/" + e.name)
        : e.name.endsWith(".js")
          ? read(dir + "/" + e.name)
          : "",
    )
    .join("\n");
const iconSources =
  js +
  "\n" +
  ["src/views", "src/modules", "src/theme"].map((d) => scan(d)).join("\n");
const lib = "node_modules/@phosphor-icons/core";
const names = {
  sparkles: "sparkle",
  library: "books",
  "chart-column": "chart-bar",
  "user-round": "user",
  "layout-grid": "squares-four",
  "panels-top-left": "columns",
  "library-big": "books",
  "toggle-right": "toggle-right",
  "toggle-left": "toggle-left",
  "chevron-right": "caret-right",
  "chevron-left": "caret-left",
  "chevron-down": "caret-down",
  settings: "gear-six",
  "circle-ellipsis": "dots-three",
  "sliders-horizontal": "sliders-horizontal",
  "circle-user-round": "user-circle",
  "square-pen": "note-pencil",
  search: "magnifying-glass",
  ellipsis: "dots-three",
  "calendar-days": "calendar-blank",
  "book-image": "book",
  "panel-bottom": "app-window",
  "gallery-horizontal": "images",
  droplet: "drop",
  "separator-horizontal": "line-segment",
  "refresh-cw": "arrows-clockwise",
  "notebook-pen": "notepad",
  "folder-tree": "tree-structure",
  history: "clock-counter-clockwise",
  blend: "intersect",
  blocks: "puzzle-piece",
  "book-marked": "book-bookmark",
  "scroll-text": "scroll",
  "log-out": "sign-out",
  layers: "stack",
  menu: "list",
  "step-forward": "skip-forward",
  send: "paper-plane-tilt",
  "eye-off": "eye-slash",
  "rotate-ccw": "arrow-counter-clockwise",
  download: "download-simple",
  type: "text-aa",
};
const symbols = new Set();
for (const [, name] of iconSources.matchAll(/["']([a-z][a-z0-9-]*)["']/g)) {
  const asset = Object.hasOwn(names, name) ? names[name] : name;
  if (
    !fs.existsSync(lib + "/assets/regular/" + asset + ".svg") &&
    !Object.hasOwn(names, name)
  )
    continue;
  for (const weight of ["regular", "fill"]) {
    const suffix = weight === "fill" ? "-fill" : "";
    const paths = read(
      lib + "/assets/" + weight + "/" + asset + suffix + ".svg",
    )
      .replace(/^<svg[^>]*>/, "")
      .replace("</svg>", "");
    symbols.add(
      `<symbol id="fl-i-${name}${suffix}" viewBox="0 0 256 256" fill="currentColor">${paths}</symbol>`,
    );
  }
}
const sprite = `<svg xmlns="http://www.w3.org/2000/svg" id="fl-sprite" width="0" height="0" style="position:absolute" aria-hidden="true"><!--${read(lib + "/LICENSE")}-->${[...symbols].join("")}</svg>`;
fs.writeFileSync("src/assets/icons-phosphor.svg", sprite);
const css = [
  "tokens",
  "shell",
  "modals",
  "home",
  "home-responsive",
  "shelf",
  "extras",
  "glass",
]
  .map((x) => read("src/styles/" + x + ".css"))
  .join("\n")
  .replace(
    /url\((.+?\.(webp|svg|png|jpg))\)/g,
    (_, p, ext) =>
      "url(data:image/" +
      (ext === "svg" ? "svg+xml" : ext) +
      ";base64," +
      fs.readFileSync("assets/" + p).toString("base64") +
      ")",
  );
fs.writeFileSync(
  "preview/visual-gate.html",
  `<!doctype html><html lang="zh-CN" data-fl-active="1"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#e9f2fc"><title>Folio · 首页</title><style>${css}</style></head><body class="fl-body">${sprite}<div id="fl-app"></div><div id="fl-modal"></div><script>(()=>{ ${js} })();</script></body></html>`,
);
