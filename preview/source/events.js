document.addEventListener("click", (e) => {
  if (e.target.classList.contains("fl-overlay")) return close();
  const a = e.target.closest("[data-act]")?.dataset.act;
  if (a && Date.now() > suppress) actions(a);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close();
  if (e.key === "Enter" && e.target.matches(".fl-trend")) go(2);
});
document.addEventListener("input", (e) => {
  const el = e.target,
    key = el.dataset.key;
  if (el.dataset.glyph && e.isComposing) return;
  if (el.dataset.glyph) {
    const val = el.value.trim();
    const first =
      typeof Intl.Segmenter === "function"
        ? [...new Intl.Segmenter().segment(val)][0]?.segment
        : Array.from(val)[0];
    replaceIcon(el.dataset.glyph, first);
    return;
  }
  if (el.dataset.upload && el.files[0]) {
    const file = el.files[0];
    if (
      !["image/png", "image/webp", "image/svg+xml"].includes(file.type) ||
      file.size > 150000
    )
      return explain("图标格式", "请选择 150 KB 内的 PNG、WebP 或 SVG。");
    const reader = new FileReader();
    reader.onload = () => replaceIcon(el.dataset.upload, reader.result);
    reader.readAsDataURL(file);
    return;
  }
  if (el.id === "fl-search") {
    q = el.value;
    document.querySelector("#fl-results").innerHTML = results();
  }
  if (el.id === "fl-find")
    modal
      .querySelectorAll(".fl-line")
      .forEach(
        (x) =>
          (x.style.display = x.textContent.includes(el.value) ? "" : "none"),
      );
  if (el.id === "fl-journal") {
    s["journal" + current] = el.value;
    save();
  }
  if (key === "chapter") {
    chapter = +el.value;
    return;
  }
  if (key) {
    s[key] = key === "accent" ? el.value : +el.value;
    changed(key);
    if (el.nextElementSibling?.tagName === "OUTPUT")
      el.nextElementSibling.value = el.value;
    draw();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.dataset.key === "chapter") draw();
});
let startX = null,
  suppress = 0;
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".fl-current")) startX = e.clientX;
});
document.addEventListener("pointerup", (e) => {
  if (startX !== null && Math.abs(e.clientX - startX) > 45) {
    slide = (slide + (e.clientX < startX ? 1 : 3)) % 4;
    suppress = Date.now() + 300;
    draw();
  }
  startX = null;
});
document.addEventListener("pointercancel", () => (startX = null));
window.addEventListener("resize", () => {
  if (page === 1 && s.view === 3)
    document.querySelector("#fl-results").innerHTML = results();
});
if (s.random && (!s.link || !s.overrides.includes(0)))
  s.accent = colors[Math.floor(Math.random() * colors.length)];
draw();
if (s.splash) {
  sheet("Folio", '<div class="fl-banner" style="height:160px"></div>');
  setTimeout(() => {
    if (modal.querySelector("h2")?.textContent === "Folio") close();
  }, 1400);
}
// Place the floating control within the visible viewport even after rotation.
let drag = null;
function placePalette(x, y, button) {
  const left = Math.min(innerWidth - button.offsetWidth - 6, Math.max(6, x));
  const top = Math.min(innerHeight - button.offsetHeight - 6, Math.max(6, y));
  root.style.setProperty("--fl-left", left + "px");
  root.style.setProperty("--fl-top", top + "px");
}
document.addEventListener("pointerdown", (e) => {
  const button = e.target.closest(".fl-float");
  if (!button) return;
  button.setPointerCapture(e.pointerId);
  const rect = button.getBoundingClientRect();
  drag = { button, x: e.clientX, y: e.clientY, left: rect.left, top: rect.top };
});
document.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 6 || drag.active) {
    drag.active = true;
    placePalette(drag.left + dx, drag.top + dy, drag.button);
  }
});
document.addEventListener("pointerup", () => {
  if (drag?.active) suppress = Date.now() + 240;
  drag = null;
});
document.addEventListener("pointercancel", () => (drag = null));
window.addEventListener("resize", () => {
  const button = document.querySelector(".fl-float");
  if (button && root.style.getPropertyValue("--fl-left")) {
    const rect = button.getBoundingClientRect();
    placePalette(rect.left, rect.top, button);
  }
});
