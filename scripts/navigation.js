/* navigation.js - sticky header state, mobile menu, active section highlight */
(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelectorAll('.nav-link[data-section]');
  if (!header) return;

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, {
    passive: true
  });
  onScroll();

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // close the menu after choosing a link or pressing Escape
    document.querySelectorAll('.nav-list a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active section highlighting (home page only: sections exist there)
  var map = {};
  links.forEach(function (l) {
    map[l.dataset.section] = l;
  });
  var sections = Object.keys(map).map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) {
            l.classList.remove('is-active');
            l.removeAttribute('aria-current');
          });
          var l = map[en.target.id];
          if (l) {
            l.classList.add('is-active');
            l.setAttribute('aria-current', 'true');
          }
        }
      });
    }, {
      rootMargin: '-45% 0px -50% 0px'
    });
    sections.forEach(function (s) {
      io.observe(s);
    });
  }
})();
