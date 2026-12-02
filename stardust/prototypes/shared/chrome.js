/* Coca-Cola EthicsPoint hotline — shared header interactions (replica).
   - Language globe opens the full-screen chooser; ✖, Escape and a backdrop click close it.
   - Hamburger (≤1024px) toggles .nav-links.active. */
(function () {
  function init() {
    var modal = document.getElementById('epLangModal');
    var opener = document.getElementById('epLangButton');
    if (modal && opener) {
      var closer = modal.querySelector('.close-modal');
      var open = function () {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        opener.setAttribute('aria-expanded', 'true');
        if (closer) closer.focus();
      };
      var close = function () {
        if (!modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        opener.setAttribute('aria-expanded', 'false');
        opener.focus();
      };
      opener.addEventListener('click', open);
      if (closer) closer.addEventListener('click', close);
      modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }

    var burger = document.querySelector('.hamburger');
    var links = document.querySelector('.nav-links');
    if (burger && links) {
      burger.addEventListener('click', function () {
        var on = links.classList.toggle('active');
        burger.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
