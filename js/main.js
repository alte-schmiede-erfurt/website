/* Tabs */
(function () {
  var links = document.querySelectorAll('.tabs a');
  var panels = document.querySelectorAll('.panel');
  var main = document.querySelector('main');
  var tabBar = document.querySelector('.tabs');

  // The address looks like "#preis", the photo viewer may append "&gid=1&pid=2".
  function tabFromHash() {
    var name = window.location.hash.slice(1).split('&')[0];
    return document.getElementById('panel-' + name) ? name : 'info';
  }

  function showTab(name) {
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + name;
    });
    links.forEach(function (link) {
      if (link.hash === '#' + name) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  // Put the tab bar at the top of the screen, directly above the content.
  function scrollToContent() {
    var top = main.getBoundingClientRect().top + window.pageYOffset - tabBar.offsetHeight;
    var smooth = top > window.pageYOffset &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      history.replaceState(null, '', link.hash);
      showTab(link.hash.slice(1));
      scrollToContent();
    });
  });

  window.addEventListener('hashchange', function () {
    showTab(tabFromHash());
  });

  showTab(tabFromHash());
})();

/* Google Maps is only loaded after the visitor agrees */
(function () {
  var map = document.getElementById('map');

  document.getElementById('load-map').addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.title = 'Karte: Alte Schmiede Büßleben';
    frame.allowFullscreen = true;
    frame.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1494.1013330680057!2d11.109557064221935!3d50.964976691249355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x417185bc42da6875%3A0x1905d67ec830ffad!2sAlte+Schmiede!5e0!3m2!1sde!2sde!4v1483310562399';
    map.textContent = '';
    map.appendChild(frame);
  });
})();
