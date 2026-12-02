/* faq — accordion (replica of ciCommon3.js expand-button behaviour).
   Rows start collapsed; a question (click, or Enter / Space when focused) toggles its answer
   and swaps the + / x marker class (expand-button-closed / -opened), as the source does. */
(function () {
  function init() {
    document.querySelectorAll('.faq .expand-button').forEach(function (h2) {
      var panel = document.getElementById(h2.getAttribute('aria-controls'));
      if (!panel) return;
      var toggle = function () {
        var open = h2.classList.contains('expand-button-closed');
        h2.classList.toggle('expand-button-closed', !open);
        h2.classList.toggle('expand-button-opened', open);
        panel.classList.toggle('expand-text-closed', !open);
        panel.classList.toggle('expand-text-opened', open);
        panel.hidden = !open;
      };
      h2.addEventListener('click', toggle);
      h2.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
