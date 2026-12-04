/* Theme toggle, active nav item, footer year. No dependencies. */
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  function setLabel() {
    var dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function stored() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  setLabel();

  toggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    setLabel();
  });

  // Follow the OS preference only while the visitor has not chosen a theme.
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', function (event) {
    if (stored()) return;
    root.dataset.theme = event.matches ? 'dark' : 'light';
    setLabel();
  });

  // Highlight the section currently in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var active = a.getAttribute('href') === '#' + entry.target.id;
          if (active) { a.setAttribute('aria-current', 'true'); }
          else { a.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { observer.observe(s); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();