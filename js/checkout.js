(function () {
  const BASE_PRICE = 599.99;
  let pixKey = '';

  function formatBRL(v) {
    return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function recalc() {
    const qtyInput = document.querySelector('[data-qty]');
    const totalEl = document.querySelector('[data-total]');
    if (!qtyInput || !totalEl) return;
    const qty = Math.max(1, Number(qtyInput.value) || 1);
    qtyInput.value = qty;
    totalEl.textContent = `R$ ${formatBRL(BASE_PRICE * qty)}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const required = ['nome', 'email', 'telefone', 'endereco'];
    const valid = required.every(name => {
      const field = form.querySelector(`[name=${name}]`);
      return field && field.value.trim().length > 2;
    });
    if (!valid) {
      alert('Preencha seus dados para finalizar a compra.');
      return;
    }
    showPixModal();
  }

  function showPixModal() {
    const modal = document.querySelector('[data-pix-modal]');
    if (modal) modal.style.display = 'flex';
  }

  function hidePixModal() {
    const modal = document.querySelector('[data-pix-modal]');
    if (modal) modal.style.display = 'none';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const qtyInput = document.querySelector('[data-qty]');
    if (qtyInput) qtyInput.addEventListener('input', recalc);
    recalc();

    const pixModalEl = document.querySelector('[data-pix-code-modal]');
    const pixBtnModal = document.querySelector('[data-copy-pix-modal]');

    const generatePixKey = () => {
      const rand = (window.crypto && crypto.getRandomValues)
        ? crypto.getRandomValues(new Uint32Array(3)).join('-')
        : Math.random().toString(36).slice(2, 10).toUpperCase();
      pixKey = `PIX-ROYAL-${rand}`;
      if (pixModalEl) pixModalEl.textContent = pixKey;
    };

    generatePixKey();

    const copyHandler = (btn) => async () => {
      if (!navigator.clipboard) {
        btn.textContent = 'Copie manualmente';
        return;
      }
      try {
        await navigator.clipboard.writeText(pixKey);
        btn.textContent = 'Pix copiado!';
        setTimeout(() => { btn.textContent = 'Copiar chave Pix'; }, 1400);
      } catch (err) {
        btn.textContent = 'Falha ao copiar';
        setTimeout(() => { btn.textContent = 'Copiar chave Pix'; }, 1600);
      }
    };

    if (pixBtnModal) pixBtnModal.addEventListener('click', copyHandler(pixBtnModal));

    const closeButtons = document.querySelectorAll('[data-close-pix-modal]');
    closeButtons.forEach(btn => btn.addEventListener('click', hidePixModal));

    const form = document.querySelector('[data-checkout-form]');
    if (form) form.addEventListener('submit', handleSubmit);
  });
})();
