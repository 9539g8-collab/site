document.addEventListener('DOMContentLoaded', () => {
  const qtyInput = document.querySelector('[data-qty]');
  const qtyLabel = document.querySelector('[data-qty-label]');
  const totalEl = document.querySelector('[data-total]');
  const basePriceEl = document.querySelector('[data-base-price]');
  const form = document.getElementById('checkout-form');

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function recalcTotal() {
    if (!qtyInput || !totalEl || !basePriceEl) return;
    const base = Number(basePriceEl.textContent) || 599.99;
    const qty = Math.max(1, Number(qtyInput.value) || 1);
    qtyInput.value = qty;
    qtyLabel.textContent = qty;
    totalEl.textContent = formatBRL(base * qty);
  }

  if (qtyInput) {
    qtyInput.addEventListener('input', recalcTotal);
    recalcTotal();
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.router) window.router.goTo('obrigado');
    });
  }

  const backButtons = document.querySelectorAll('[data-back]');
  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.router) window.router.goTo(btn.dataset.back);
    });
  });

  if (window.updateStockElements) window.updateStockElements();
});
