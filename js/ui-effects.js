(function () {
  const STOCK_KEY = 'royalStockValue';
  const MIN_STOCK = 3;

  function getStock() {
    const saved = localStorage.getItem(STOCK_KEY);
    if (saved) return Math.max(MIN_STOCK, Number(saved));
    localStorage.setItem(STOCK_KEY, '12');
    return 12;
  }

  function setStock(value) {
    const next = Math.max(MIN_STOCK, value);
    localStorage.setItem(STOCK_KEY, String(next));
    return next;
  }

  function updateStockElements() {
    const stock = getStock();
    document.querySelectorAll('[data-stock]').forEach(el => {
      el.textContent = `Últimas ${stock} unidades`;
    });
  }

  function scheduleStockDrop() {
    const delay = 20000 + Math.random() * 20000;
    setTimeout(() => {
      const current = getStock();
      if (current > MIN_STOCK) {
        setStock(current - 1);
        updateStockElements();
      }
      scheduleStockDrop();
    }, delay);
  }

  function initParallax() {
    const items = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!items.length) return;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      items.forEach(el => {
        const depth = 12;
        el.style.transform = `translateY(${-(y / depth)}px)`;
      });
    });
  }

  function bindHoverGlow() {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => btn.classList.add('breathe'));
      btn.addEventListener('mouseleave', () => btn.classList.remove('breathe'));
    });
  }

  function bindSmoothScroll() {
    document.querySelectorAll('[data-scroll]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const target = document.getElementById(trigger.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateStockElements();
    scheduleStockDrop();
    initParallax();
    bindHoverGlow();
    bindSmoothScroll();
  });

  window.updateStockElements = updateStockElements;
})();
