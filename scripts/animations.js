/* animations.js - scroll reveal and page transitions. All motion is skipped
   when the visitor prefers reduced motion. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  // Page transition: short fade-out before following internal page links
  if (!reduce) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
      var href = a.getAttribute('href');
      if (/^(#|mailto:|tel:|https?:)/.test(href)) return;
      if (href.split('#')[0] === '') return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(function () {
        window.location.href = a.href;
      }, 180);
    });
    // restore when returning with the browser back button
    window.addEventListener('pageshow', function () {
      document.body.classList.remove('leaving');
    });
  }
})();
