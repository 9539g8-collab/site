(function () {
  const KEY = 'royalCountdownStart';
  const DURATION = 15 * 60 * 1000;

  function getStart() {
    const saved = localStorage.getItem(KEY);
    if (saved) return Number(saved);
    const now = Date.now();
    localStorage.setItem(KEY, String(now));
    return now;
  }

  function remainingMs() {
    return Math.max(0, getStart() + DURATION - Date.now());
  }

  function format(ms) {
    const total = Math.floor(ms / 1000);
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function update() {
    const ms = remainingMs();
    const label = format(ms);
    document.querySelectorAll('[data-countdown]').forEach(el => el.textContent = label);
  }

  document.addEventListener('DOMContentLoaded', () => {
    update();
    setInterval(update, 1000);
  });
})();
