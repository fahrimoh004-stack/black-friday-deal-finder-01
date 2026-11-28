// Deal Finder: list with search and filters, and a page per deal, on hash
// routes. Filter state lives in the hash, so a filtered view is a link:
//
//   #/                              the full list
//   #/?q=airpods                   search
//   #/?cat=Audio&min=50            category + 50%-or-more filter
//   #/?sort=save                   sorted by biggest saving
//   #/deal/<id>                    one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { dealPage, listPage, missing, percentOff, saving } from "./views.js";

const app = document.getElementById("app");
const cats = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

function readState() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query ?? "");
  return {
    path: path ?? "",
    q: params.get("q") ?? "",
    cat: params.get("cat") ?? "",
    store: params.get("store") ?? "",
    min: Number(params.get("min") ?? 0) || 0,
    sort: params.get("sort") ?? "pct",
  };
}

function writeState(s) {
  const params = new URLSearchParams();
  if (s.q) params.set("q", s.q);
  if (s.cat) params.set("cat", s.cat);
  if (s.store) params.set("store", s.store);
  if (s.min) params.set("min", String(s.min));
  if (s.sort !== "pct") params.set("sort", s.sort);
  const qs = params.toString();
  location.hash = "#/" + (qs ? `?${qs}` : "");
}

function applyFilters(s) {
  const q = s.q.trim().toLowerCase();
  let shown = deals.filter(
    (d) =>
      (s.cat === "" || d.category === s.cat) &&
      (s.store === "" || d.store === s.store) &&
      percentOff(d) >= s.min &&
      (q === "" || `${d.title} ${d.store} ${d.category} ${d.blurb}`.toLowerCase().includes(q)),
  );
  const by = {
    pct: (a, b) => percentOff(b) - percentOff(a) || saving(b) - saving(a),
    save: (a, b) => saving(b) - saving(a),
    low: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(by[s.sort] ?? by.pct);
  return shown;
}

function render() {
  window.__shotReady = false;
  const s = readState();
  const dealMatch = s.path.match(/^deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Deal Finder`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = "Black Friday Deal Finder 2026";
    const shown = applyFilters(s);
    app.innerHTML = listPage({ deals, cats, stores, ...s, shown });
    const q = app.querySelector("#q");
    const store = app.querySelector("#store");
    const min = app.querySelector("#min");
    const sort = app.querySelector("#sort");
    let timer = 0;
    q.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => writeState({ ...readState(), q: q.value }), 250);
    });
    store.addEventListener("change", () => writeState({ ...readState(), store: store.value }));
    min.addEventListener("change", () => writeState({ ...readState(), min: Number(min.value) }));
    sort.addEventListener("change", () => writeState({ ...readState(), sort: sort.value }));
    app.querySelectorAll(".chip").forEach((chip) =>
      chip.addEventListener("click", () => writeState({ ...readState(), cat: chip.dataset.cat })),
    );
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
