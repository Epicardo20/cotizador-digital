// ui.js — Renderizado del DOM
import { PROJECT_TYPES, EXTRAS, DEADLINES } from './data.js';
import { formatMXN } from './calculator.js';

// ── Render project type grid ────────────────────────────
export function renderTypes(selectedId) {
  const grid = document.getElementById('typeGrid');
  if (!grid) return;
  grid.innerHTML = PROJECT_TYPES.map(t => `
    <div class="type-card ${t.id === selectedId ? 'selected' : ''}" data-type="${t.id}" data-price="${t.price}">
      <span class="type-card__emoji">${t.emoji}</span>
      <span class="type-card__name">${t.name}</span>
      <span class="type-card__price">${formatMXN(t.price)}</span>
    </div>
  `).join('');
}

// ── Render extras grid ──────────────────────────────────
export function renderExtras(selectedIds) {
  const grid = document.getElementById('extrasGrid');
  if (!grid) return;
  grid.innerHTML = EXTRAS.map(e => `
    <div class="extra-card ${selectedIds.has(e.id) ? 'selected' : ''}" data-extra="${e.id}" data-price="${e.price}">
      <div class="extra-card__left">
        <p class="extra-card__name">${e.name}</p>
        <p class="extra-card__sub">${e.sub} · ${formatMXN(e.price)}</p>
      </div>
      <div class="extra-card__check">${selectedIds.has(e.id) ? '✓' : ''}</div>
    </div>
  `).join('');
}

// ── Render deadline buttons ─────────────────────────────
export function renderDeadlines(selectedId) {
  const wrap = document.getElementById('deadlineOptions');
  if (!wrap) return;
  wrap.innerHTML = DEADLINES.map(d => `
    <button class="deadline-btn ${d.id === selectedId ? 'selected' : ''}" data-deadline="${d.id}" data-mult="${d.multiplier}">
      <span class="deadline-btn__weeks">${d.label}</span>
      <span class="deadline-btn__label">${d.sublabel}</span>
    </button>
  `).join('');
}

// ── Update summary panel ────────────────────────────────
export function updateSummary({ typeLabel, extras, multiplier, subtotal, adjustment, total }) {
  // Animate price
  const priceEl = document.getElementById('totalPrice');
  if (priceEl) {
    priceEl.classList.remove('price-animate');
    void priceEl.offsetWidth; // reflow
    priceEl.classList.add('price-animate');
    priceEl.textContent = formatMXN(total);
  }

  // Summary list
  const list = document.getElementById('summaryList');
  if (!list) return;

  let html = `<div class="summary-item"><span class="summary-item__name">${typeLabel}</span><span class="summary-item__val">${formatMXN(subtotal - extras.reduce((a,b)=>a+b.price,0))}</span></div>`;
  extras.forEach(e => {
    html += `<div class="summary-item"><span class="summary-item__name">${e.name}</span><span class="summary-item__val">+${formatMXN(e.price)}</span></div>`;
  });
  if (adjustment !== 0) {
    const cls = adjustment < 0 ? 'summary-item--discount' : 'summary-item--surcharge';
    const sign = adjustment < 0 ? '-' : '+';
    const label = adjustment < 0 ? `Descuento ${((1-multiplier)*100).toFixed(0)}%` : `Urgencia +${((multiplier-1)*100).toFixed(0)}%`;
    html += `<div class="summary-item ${cls}"><span class="summary-item__name">${label}</span><span class="summary-item__val">${sign}${formatMXN(adjustment)}</span></div>`;
  }
  list.innerHTML = html;
}

// ── Modal helpers ───────────────────────────────────────
export function openModal(price) {
  const overlay = document.getElementById('modalOverlay');
  const priceEl = document.getElementById('modalPrice');
  if (overlay) overlay.classList.remove('hidden');
  if (priceEl) priceEl.textContent = formatMXN(price);
}
export function closeModal() {
  document.getElementById('modalOverlay')?.classList.add('hidden');
}
