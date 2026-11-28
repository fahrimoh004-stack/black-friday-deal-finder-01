// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page.
//
// Verdict signal — the "is it really a deal?" check, shown on every card:
//   50% off or more  -> REAL DEAL (a cut this deep is rarely a fake markdown)
//   30–49% off       -> Good deal
//   under 30% off     -> Small cut (honest label: the saving is modest)

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saving = (d) => d.was - d.price;
export function verdict(d) {
  const p = percentOff(d);
  if (p >= 50) return { cls: "real", label: "★ REAL DEAL" };
  if (p >= 30) return { cls: "good", label: "Good deal" };
  return { cls: "weak", label: "Small cut" };
}
export const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export function card(d) {
  const v = verdict(d);
  return `<li class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <div class="meta"><span class="pill">${escape(d.store)}</span><span class="pill">${escape(d.category)}</span></div>
  <div class="price-row"><span class="price">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span></div>
  <div><span class="verdict ${v.cls}">${v.label}</span> <span class="save">Save ${usd(saving(d))}</span></div>
  <p class="blurb">${escape(d.blurb)}</p>
  <div class="checked">Checked ${day(d.checked)}</div>
  <div class="actions"><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">At ${escape(d.store)} ↗</a><a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a></div>
</li>`;
}

export function rows(shown) {
  if (shown.length === 0)
    return '<li class="empty">No deal matches those filters. Try clearing the search or picking another category.</li>';
  return shown.map(card).join("");
}

export function listPage({ deals, cats, stores, q, cat, store, min, sort, shown }) {
  const totalSave = deals.reduce((a, d) => a + saving(d), 0);
  const realDeals = deals.filter((d) => percentOff(d) >= 50).length;
  const chip = (c) =>
    `<button class="chip${cat === c ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`;
  return `<section class="stats">
  <div class="stat"><b>${deals.length}</b><span>real deals listed</span></div>
  <div class="stat"><b>${usd(Math.round(totalSave))}</b><span>total savings if you bought one of each</span></div>
  <div class="stat"><b>${realDeals}</b><span>REAL DEALs — 50% off or more</span></div>
  <div class="stat"><b>${stores.length}</b><span>stores covered</span></div>
</section>
<section class="controls">
  <input type="search" id="q" placeholder="Search deals, stores, categories…" value="${escape(q)}" aria-label="Search deals">
  <select id="store" aria-label="Filter by store">
    <option value="">All stores</option>
    ${stores.map((s) => `<option${store === s ? " selected" : ""}>${escape(s)}</option>`).join("")}
  </select>
  <select id="min" aria-label="Filter by discount">
    <option value="0"${min === 0 ? " selected" : ""}>Any discount</option>
    <option value="30"${min === 30 ? " selected" : ""}>30% off or more</option>
    <option value="50"${min === 50 ? " selected" : ""}>50% off or more</option>
    <option value="70"${min === 70 ? " selected" : ""}>70% off or more</option>
  </select>
  <select id="sort" aria-label="Sort deals">
    <option value="pct"${sort === "pct" ? " selected" : ""}>Biggest discount first</option>
    <option value="save"${sort === "save" ? " selected" : ""}>Biggest saving first</option>
    <option value="low"${sort === "low" ? " selected" : ""}>Lowest price first</option>
    <option value="az"${sort === "az" ? " selected" : ""}>Name A–Z</option>
  </select>
  <div class="chips"><button class="chip${cat === "" ? " on" : ""}" data-cat="">All categories</button>${cats.map(chip).join("")}</div>
</section>
<p class="count">Showing <b>${shown.length}</b> of ${deals.length} deals · all prices checked 28 Nov 2026</p>
<ul class="grid">${rows(shown)}</ul>`;
}

export function dealPage(d) {
  const v = verdict(d);
  const why =
    v.cls === "real"
      ? `At ${percentOff(d)}% off — ${usd(saving(d))} below its usual price — this is a cut deep enough to be a genuine Black Friday deal, not a small markdown dressed up as one.`
      : v.cls === "good"
        ? `At ${percentOff(d)}% off — ${usd(saving(d))} below its usual price — this is a solid saving on a real product at a named store.`
        : `Only ${percentOff(d)}% off (${usd(saving(d))} saved), so treat this as a modest cut: worth it if you already wanted it, not a reason to buy on its own.`;
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <div class="meta"><span class="pill">${escape(d.store)}</span><span class="pill">${escape(d.category)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
  <p class="price-row"><span class="price">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span><span class="save">Save ${usd(saving(d))}</span></p>
  <p>${escape(d.blurb)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(saving(d))}</dd>
    ${d.code ? `<dt>Discount code</dt><dd><span class="code">${escape(d.code)}</span></dd>` : ""}
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><strong>Is it really a deal?</strong> ${why}</p>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">Find it at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function missing() {
  return `<p><a class="back" href="#/">&larr; All deals</a></p><h1>Not found</h1><p>There is no deal at this address.</p>`;
}
