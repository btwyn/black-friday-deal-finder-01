// HTML for every page of The Friday Ledger, built from the deal data.
// Every value from the data is escaped before it goes into the page.

import { percentOff, savings, verdictFor } from './verdict.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US')}`;
const checkedAt = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

function verdictBadge(deal) {
  const v = verdictFor(deal);
  return `<span class="verdict verdict-${v.tone}">${escape(v.label)}</span>`;
}

export function dealCard(d) {
  const v = verdictFor(d);
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><strong class="sale">${usd(d.price)}</strong>
    <s class="was">${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(savings(d))} · ${escape(v.reason)}</p>
  <div class="card-foot">
    ${verdictBadge(d)}
    <span class="checked">Checked ${checkedAt(d.checked)}</span>
  </div>
  <p class="source">Read in: ${escape(d.source)}</p>
  <p><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function dealCards(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Clear the search or loosen a filter.</p>';
  }
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

export function statsBar(deals, all) {
  const totalSaved = all.reduce((sum, d) => sum + savings(d), 0);
  const stores = new Set(all.map((d) => d.store)).size;
  const newLows = all.filter((d) => verdictFor(d).label === 'New low').length;
  return `<p class="stats"><strong>${deals.length}</strong> of <strong>${all.length}</strong> deals shown ·
    <strong>${stores}</strong> stores · <strong>${newLows}</strong> ${newLows === 1 ? 'new low' : 'new lows'} ·
    <strong>${usd(totalSaved)}</strong> total savings on this board</p>`;
}

export function filters(state, categories, stores) {
  const catOptions = ['All categories', ...categories]
    .map((c) => `<option value="${escape(c)}"${state.category === c ? ' selected' : ''}>${escape(c)}</option>`)
    .join('');
  const storeOptions = ['All stores', ...stores]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`)
    .join('');
  return `<section class="controls" aria-label="Search and filters">
  <label class="search-label">Search
    <input id="q" type="search" placeholder="Product, store or category…" value="${escape(state.query)}">
  </label>
  <label>Category
    <select id="category">${catOptions}</select>
  </label>
  <label>Store
    <select id="store">${storeOptions}</select>
  </label>
  <label>Discount
    <select id="discount">
      <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
      <option value="25"${state.minOff === 25 ? ' selected' : ''}>25% off or more</option>
      <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
      <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
    </select>
  </label>
  <label>Sort
    <select id="sort">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
      <option value="savings"${state.sort === 'savings' ? ' selected' : ''}>Biggest saving ($)</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest sale price</option>
      <option value="verdict"${state.sort === 'verdict' ? ' selected' : ''}>Best verdict first</option>
    </select>
  </label>
</section>`;
}

export function listPage(deals, all, state, categories, stores) {
  return `<h1>Black Friday deals, checked today</h1>
<p class="lede">Every deal below was found and price-checked by our agent on 28 November 2026 — sale price, usual price, store link and the time it was checked, on each card. Use search and filters to find the bargain you actually want.</p>
${filters(state, categories, stores)}
${statsBar(deals, all)}
${dealCards(deals)}`;
}

export function dealPage(d, siblings) {
  const v = verdictFor(d);
  const others = siblings
    .filter((o) => o.id !== d.id && o.category === d.category)
    .slice(0, 3);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><strong class="sale">${usd(d.price)}</strong>
    <s class="was">${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save <strong>${usd(savings(d))}</strong></p>
  <p class="verdict-line">${verdictBadge(d)} ${escape(v.reason)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — save ${usd(savings(d))}</dd>
    <dt>Price checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="store-link big-link" href="${escape(d.url)}" target="_blank" rel="noopener">Buy it at ${escape(d.store)} ↗</a></p>
  <p class="note">The store page is the final word on price and stock — check it before you buy.</p>
</article>
${others.length > 0 ? `<section class="more"><h2>More in ${escape(d.category)}</h2><div class="grid">${others.map(dealCard).join('')}</div></section>` : ''}`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
