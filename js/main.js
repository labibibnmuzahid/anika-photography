/* =========================================================================
   ANIKA PHOTOGRAPHY — interactions
   Nav state · mobile menu · scroll reveal · gallery lightbox
   (Anika will layer her custom "hollow"/hover effects on top of this.)
   ========================================================================= */
(function () {
  'use strict';

  /* ---- nav: solid background after scroll ---- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile menu ---- */
  var toggle = document.getElementById('navToggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('#navLinks a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- gallery lightbox ---- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = document.getElementById('lbImg');
    var lbCount = document.getElementById('lbCount');
    var shots = Array.prototype.slice.call(document.querySelectorAll('.gallery .shot img'));
    var idx = 0;

    var render = function () {
      var src = shots[idx].getAttribute('src');
      lbImg.setAttribute('src', src);
      lbImg.setAttribute('alt', shots[idx].getAttribute('alt') || '');
      if (lbCount) lbCount.textContent = (idx + 1) + ' / ' + shots.length;
    };
    var open = function (i) {
      idx = i; render();
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    var close = function () {
      lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    var move = function (d) { idx = (idx + d + shots.length) % shots.length; render(); };

    shots.forEach(function (img, i) {
      img.addEventListener('click', function () { open(i); });
    });
    var byId = function (id) { return document.getElementById(id); };
    if (byId('lbClose')) byId('lbClose').addEventListener('click', close);
    if (byId('lbPrev')) byId('lbPrev').addEventListener('click', function () { move(-1); });
    if (byId('lbNext')) byId('lbNext').addEventListener('click', function () { move(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === 'ArrowRight') move(1);
    });
  }

  /* ---- year in any [data-year] ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
