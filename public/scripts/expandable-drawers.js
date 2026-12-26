(function () {
  var lastExpandedRow = null;
  var triggers = document.querySelectorAll('[data-expand-trigger]');
  triggers.forEach(function (button) {
    button.addEventListener('click', function () {
      var row = button.closest('[data-expand-row]');
      if (!row) return;
      var expanded = row.classList.toggle('is-expanded');
      button.setAttribute('aria-expanded', String(expanded));
      if (expanded) {
        lastExpandedRow = row;
      } else if (lastExpandedRow === row) {
        lastExpandedRow = null;
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var active = document.activeElement;
    var row =
      active instanceof HTMLElement
        ? active.closest('[data-expand-row].is-expanded')
        : null;
    if (!row && lastExpandedRow && lastExpandedRow.classList.contains('is-expanded')) {
      row = lastExpandedRow;
    }
    if (!row) return;
    var trigger = row.querySelector('[data-expand-trigger]');
    if (!trigger) return;
    row.classList.remove('is-expanded');
    trigger.setAttribute('aria-expanded', 'false');
    if (lastExpandedRow === row) {
      lastExpandedRow = null;
    }
    if (trigger instanceof HTMLElement) {
      trigger.focus();
    }
  });
})();
