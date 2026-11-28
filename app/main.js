// The Friday Ledger: routing, search, filters and sorting.
//
//   #/            the board: search, category / store / discount filters, sorting
//   #/deal/<id>   one deal, with more from its category
//
// State lives in the URL hash for the deal page and in the controls for the
// board; every keystroke re-filters the board in place. window.__shotReady
// is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from './deals.js';
import { dealCard, dealPage, listPage, missingPage } from './views.js';
import { percentOff, savings, verdictFor } from './verdict.js';

const app = document.getElementById('app');
const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

const state = { query: '', category: 'All categories', store: 'All stores', minOff: 0, sort: 'discount' };

const verdictRank = { 'New low': 0, 'Strong deal': 1, 'Good deal': 2, 'Routine sale': 3 };

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All categories' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a),
    savings: (a, b) => savings(b) - savings(a) || percentOff(b) - percentOff(a),
    price: (a, b) => a.price - b.price || percentOff(b) - percentOff(a),
    verdict: (a, b) => verdictRank[verdictFor(a).label] - verdictRank[verdictFor(b).label] || percentOff(b) - percentOff(a),
  };
  return [...shown].sort(by[state.sort]);
}

function renderList() {
  document.title = 'The Friday Ledger — Real Black Friday Deals, Checked Today';
  app.innerHTML = listPage(applyFilters(), deals, state, categories, stores);
  const q = app.querySelector('#q');
  q.addEventListener('input', () => {
    state.query = q.value;
    refreshBoard();
  });
  for (const [id, key, parse] of [
    ['category', 'category', (v) => v],
    ['store', 'store', (v) => v],
    ['discount', 'minOff', (v) => Number(v)],
    ['sort', 'sort', (v) => v],
  ]) {
    app.querySelector(`#${id}`).addEventListener('change', (event) => {
      state[key] = parse(event.target.value);
      refreshBoard();
    });
  }
}

// Re-render only the stats and the grid, so the search box never loses focus
// or the caret while the shopper types.
function refreshBoard() {
  const shown = applyFilters();
  const stats = app.querySelector('.stats');
  if (stats) {
    const totalSaved = deals.reduce((sum, d) => sum + savings(d), 0);
    const storeCount = new Set(deals.map((d) => d.store)).size;
    const newLows = deals.filter((d) => verdictFor(d).label === 'New low').length;
    stats.innerHTML = `<strong>${shown.length}</strong> of <strong>${deals.length}</strong> deals shown · <strong>${storeCount}</strong> stores · <strong>${newLows}</strong> ${newLows === 1 ? 'new low' : 'new lows'} · <strong>$${totalSaved.toLocaleString('en-US')}</strong> total savings on this board`;
  }
  const grid = app.querySelector('.grid');
  const empty = app.querySelector('.empty');
  const html = shown.length === 0
    ? '<p class="empty">No deal matches those filters. Clear the search or loosen a filter.</p>'
    : `<div class="grid">${shown.map(dealCard).join('')}</div>`;
  if (grid) grid.outerHTML = html;
  else if (empty) empty.outerHTML = html;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | The Friday Ledger`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
