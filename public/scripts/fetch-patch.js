(function () {
  try {
    var desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (desc && desc.get && !desc.set && desc.configurable) {
      var currentFetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        value: currentFetch,
        writable: true,
        configurable: true,
        enumerable: desc.enumerable !== false,
      });
    }
  } catch (_) {}
})();
