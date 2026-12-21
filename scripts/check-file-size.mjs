import fs from "node:fs";
import path from "node:path";
export function checkSize(dir = "src") {
  const offenders = [];
  function visit(root) {
    for (const f of fs.readdirSync(root, { withFileTypes: true })) {
      const p = path.join(root, f.name);
      if (f.isDirectory()) {
        visit(p);
        continue;
      }
      if (!/\.(?:js|ts|css|mjs|svg)$/.test(f.name)) continue;
      const count = fs
        .readFileSync(p, "utf8")
        .replace(/\n$/, "")
        .split("\n").length;
      if (count >= 450) console.warn(`${p}: ${count} 行，需拆分`);
      if (count > 600) offenders.push(p);
    }
  }
  visit(dir);
  if (offenders.length)
    throw new Error("超过 600 行限制 " + offenders.join(", "));
}
checkSize();
