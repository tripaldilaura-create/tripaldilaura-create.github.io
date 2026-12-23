// Preserve original titles and categories. Only supplied HTTP links become anchors.
const results = document.querySelector(".archive-results");
for (const e of [...(window.ARCHIVE_DATA || [])].sort(
  (a, b) => b.year.localeCompare(a.year) || b.date.localeCompare(a.date),
)) {
  const r = document.createElement("div");
  r.className = "entry";
  r.setAttribute("role", "listitem");
  r.dataset.year = e.year;
  r.dataset.type = e.type;
  r.dataset.keywords = [e.keywords, e.date, e.title, e.context, e.year, e.type].join(" ");
  const y = document.createElement("small");
  y.textContent = e.year;
  const middle = document.createElement("div");
  const title = document.createElement(/^https?:\/\//i.test(e.url || "") ? "a" : "span");
  title.className = "archive-title";
  title.textContent = e.title;
  if (title.tagName === "A") {
    title.href = e.url;
    title.target = "_blank";
    title.rel = "noopener noreferrer";
  }
  const ctx = document.createElement("small");
  ctx.className = "archive-context";
  ctx.textContent = e.context;
  middle.append(title, ctx);
  const t = document.createElement("small");
  t.textContent = e.type;
  r.append(y, middle, t);
  results.append(r);
}
const archiveRows = [...results.children];
const search = document.getElementById("archive-search"),
  year = document.getElementById("archive-year"),
  type = document.getElementById("archive-type");
for (const [select, key] of [
  [year, "year"],
  [type, "type"],
]) {
  [...new Set(archiveRows.map((r) => r.dataset[key]))]
    .sort((a, b) => (key === "year" ? b.localeCompare(a) : a.localeCompare(b)))
    .forEach((v) => select.add(new Option(v, v)));
}
function filterArchive() {
  document.querySelector(".archive-results").scrollTop = 0;
  let n = 0;
  archiveRows.forEach((r) => {
    r.hidden = !(
      r.dataset.keywords.toLowerCase().includes(search.value.trim().toLowerCase()) &&
      (!year.value || r.dataset.year === year.value) &&
      (!type.value || r.dataset.type === type.value)
    );
    if (!r.hidden) n++;
  });
  document.getElementById("archive-count").textContent =
    n === 0 ? "No matching entries" : n === 1 ? "1 entry" : n + " entries";
}
search.addEventListener("input", filterArchive);
year.addEventListener("change", filterArchive);
type.addEventListener("change", filterArchive);
filterArchive();
