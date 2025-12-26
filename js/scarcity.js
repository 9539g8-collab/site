(function () {
  const STOCK_KEY = 'royalStock';
  const MIN_STOCK = 3;
  const START_STOCK = 12;
  const PROOF_KEY = 'royalProofCount';
  const START_PROOF = 423;

  function getStock() {
    const saved = localStorage.getItem(STOCK_KEY);
    if (saved) return Math.max(MIN_STOCK, Number(saved));
    localStorage.setItem(STOCK_KEY, String(START_STOCK));
    return START_STOCK;
  }

  function setStock(v) {
    const next = Math.max(MIN_STOCK, v);
    localStorage.setItem(STOCK_KEY, String(next));
    return next;
  }

  function tickStock() {
    const current = getStock();
    if (current > MIN_STOCK) {
      const drop = Math.random() > 0.5 ? 1 : 0; // slow decay
      if (drop) setStock(current - 1);
    }
    paintStock();
  }

  function paintStock() {
    const stock = getStock();
    document.querySelectorAll('[data-stock]').forEach(el => {
      el.textContent = `Restam apenas ${stock} unidades`;
    });
  }

  function getProof() {
    const saved = localStorage.getItem(PROOF_KEY);
    if (saved) return Number(saved);
    localStorage.setItem(PROOF_KEY, String(START_PROOF));
    return START_PROOF;
  }

  function setProof(v) {
    localStorage.setItem(PROOF_KEY, String(v));
    return v;
  }

  function tickProof() {
    const current = getProof();
    const increment = Math.random() > 0.7 ? 2 : 1;
    setProof(current + increment);
    paintProof();
  }

  function paintProof() {
    const proof = getProof();
    document.querySelectorAll('[data-proof]').forEach(el => {
      el.textContent = `${proof} pessoas compraram hoje`;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    paintStock();
    paintProof();
    setInterval(tickStock, 22000 + Math.random() * 14000);
    setInterval(tickProof, 15000 + Math.random() * 10000);
  });
})();
