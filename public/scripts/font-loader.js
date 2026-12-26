(function () {
  var links = document.querySelectorAll('link[data-async-fonts]');
  links.forEach(function (link) {
    link.media = 'all';
  });
})();
