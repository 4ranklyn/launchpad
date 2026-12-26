(function () {
  var triggers = document.querySelectorAll('[data-expand-trigger]');
  triggers.forEach(function (button) {
    button.addEventListener('click', function () {
      var row = button.closest('[data-expand-row]');
      if (!row) return;
      var expanded = row.classList.toggle('is-expanded');
      button.setAttribute('aria-expanded', String(expanded));
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var active = document.activeElement;
    if (!(active instanceof HTMLElement)) return;
    var row = active.closest('[data-expand-row].is-expanded');
    if (!row) return;
    var trigger = row.querySelector('[data-expand-trigger]');
    if (!trigger) return;
    row.classList.remove('is-expanded');
    trigger.setAttribute('aria-expanded', 'false');
    if (trigger instanceof HTMLElement) {
      trigger.focus();
    }
  });
})();
