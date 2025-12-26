(function () {
  function goTo(page) {
    const target = `${page}.html`;
    window.location.href = target;
  }

  function bindRoutes() {
    document.querySelectorAll('[data-route]').forEach(el => {
      el.addEventListener('click', () => {
        goTo(el.dataset.route);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', bindRoutes);

  window.router = { goTo };
})();
