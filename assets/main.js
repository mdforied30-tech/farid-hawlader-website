// Farid Hawlader website - shared scripts
document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () { menu.classList.toggle('show'); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('show'); });
    });
  }
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });
  document.querySelectorAll('form.demo-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form-msg');
      if (msg) { msg.textContent = '✅ Thanks! This is a demo form — on your real website this message would reach your inbox.'; msg.style.display = 'block'; }
      f.reset();
    });
  });
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

// ===== Animation system =====
document.addEventListener('DOMContentLoaded', function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Scroll reveal with stagger
  var targets = document.querySelectorAll('.card,.section-head,.faq-item,.cta-band,.stat,table,.lang,.note');
  targets.forEach(function (el) {
    el.classList.add('reveal');
    var siblings = el.parentElement ? Array.from(el.parentElement.children).filter(function(c){return c.classList.contains('reveal')||c.classList.contains('card')||c.classList.contains('stat')||c.classList.contains('lang');}) : [];
    var idx = Math.max(0, siblings.indexOf(el));
    el.style.setProperty('--d', Math.min(idx % 6, 5) * 0.09 + 's');
  });
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }
  // 3D tilt (fine pointers only, touch-safe)
  if (!reduced && window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('tilting');
        card.style.transform = 'perspective(900px) rotateY(' + (x * 9) + 'deg) rotateX(' + (-y * 9) + 'deg) translateY(-5px)';
      });
      card.addEventListener('mouseleave', function () {
        card.classList.remove('tilting'); card.style.transform = '';
      });
    });
    // Hero parallax
    var hero = document.querySelector('.hero');
    if (hero) hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5) * 36 + 'px');
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5) * 24 + 'px');
    });
  }
  // Animated counters
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    function run() {
      if (reduced) { el.textContent = end; return; }
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(); cio.disconnect(); } }); }, { threshold: 0.4 });
      cio.observe(el);
    } else run();
  });
});
