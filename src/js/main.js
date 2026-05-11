// main.js — Estado y eventos del cotizador
import { PROJECT_TYPES, EXTRAS, DEADLINES } from './data.js';
import { calculate }                         from './calculator.js';
import { renderTypes, renderExtras, renderDeadlines, updateSummary, openModal, closeModal } from './ui.js';
import { initReveal, animateCardSelect, animateCheckmark } from './animations.js';

// ── State ──────────────────────────────────────────────
const state = {
  typeId:     'webapp',
  extraIds:   new Set(['auth', 'reports']),
  deadlineId: 'normal',
};

// ── Derived helpers ────────────────────────────────────
function getType()     { return PROJECT_TYPES.find(t => t.id === state.typeId); }
function getExtras()   { return EXTRAS.filter(e => state.extraIds.has(e.id)); }
function getDeadline() { return DEADLINES.find(d => d.id === state.deadlineId); }

// ── Compute & render summary ───────────────────────────
function refresh() {
  const type     = getType();
  const extras   = getExtras();
  const deadline = getDeadline();

  const { subtotal, adjustment, total } = calculate({
    typePrice:   type.price,
    extraPrices: extras.map(e => e.price),
    multiplier:  deadline.multiplier,
  });

  updateSummary({
    typeLabel: type.name,
    extras,
    multiplier: deadline.multiplier,
    subtotal, adjustment, total,
  });

  // Urgency note
  const urgencyNote = document.getElementById('urgencyNote');
  if (urgencyNote) urgencyNote.classList.toggle('hidden', state.deadlineId !== 'urgent');
}

// ── Event: type selection ──────────────────────────────
function onTypeClick(e) {
  const card = e.target.closest('.type-card');
  if (!card) return;
  state.typeId = card.dataset.type;
  renderTypes(state.typeId);
  animateCardSelect(card);
  refresh();
}

// ── Event: extra toggle ────────────────────────────────
function onExtraClick(e) {
  const card = e.target.closest('.extra-card');
  if (!card) return;
  const id = card.dataset.extra;
  if (state.extraIds.has(id)) state.extraIds.delete(id);
  else state.extraIds.add(id);
  renderExtras(state.extraIds);
  animateCheckmark(document.querySelector(`[data-extra="${id}"] .extra-card__check`));
  refresh();
}

// ── Event: deadline selection ──────────────────────────
function onDeadlineClick(e) {
  const btn = e.target.closest('.deadline-btn');
  if (!btn) return;
  state.deadlineId = btn.dataset.deadline;
  renderDeadlines(state.deadlineId);
  refresh();
}

// ── Init ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderTypes(state.typeId);
  renderExtras(state.extraIds);
  renderDeadlines(state.deadlineId);
  refresh();
  initReveal();

  // Bind events via delegation
  document.getElementById('typeGrid')
    ?.addEventListener('click', onTypeClick);
  document.getElementById('extrasGrid')
    ?.addEventListener('click', onExtraClick);
  document.getElementById('deadlineOptions')
    ?.addEventListener('click', onDeadlineClick);

  document.getElementById('btnQuote')
    ?.addEventListener('click', () => {
      const type     = getType();
      const extras   = getExtras();
      const deadline = getDeadline();
      const { total } = calculate({
        typePrice: type.price,
        extraPrices: extras.map(e => e.price),
        multiplier: deadline.multiplier,
      });
      openModal(total);
    });

  document.getElementById('modalClose')
    ?.addEventListener('click', closeModal);
  document.getElementById('modalOverlay')
    ?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
});
