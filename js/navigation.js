(function () {
  const routes = ['home', 'oferta', 'checkout', 'obrigado'];
  const allowed = {
    home: ['oferta'],
    oferta: ['checkout', 'home'],
    checkout: ['obrigado', 'oferta'],
    obrigado: ['home']
  };

  function currentPage() {
    const parts = window.location.pathname.split('/');
    const file = parts[parts.length - 1] || 'home.html';
    const name = file.replace('.html', '') || 'home';
    return routes.includes(name) ? name : 'home';
  }

  function go(page) {
    if (!routes.includes(page)) return;
    const current = currentPage();
    const can = allowed[current] || [];
    if (!can.includes(page)) return;
    window.location.href = `${page}.html`;
  }

  function bind() {
    document.querySelectorAll('[data-route]').forEach(btn => {
      btn.addEventListener('click', () => go(btn.dataset.route));
    });
  }

  document.addEventListener('DOMContentLoaded', bind);
  window.navigationFlow = { go };
})();
