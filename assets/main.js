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
    el.style.setProperty('--d', Math.min(idx % 6, 5) * 0.16 + 's');
  });
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.22, rootMargin: '0px 0px -14% 0px' });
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

// ===== V2: real 3D scene, particles, word flip, parallax, magnetic =====
document.addEventListener('DOMContentLoaded', function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Headline word flip-in (preserves .grad span)
  document.querySelectorAll('.hero h1').forEach(function (h1) {
    var i = 0;
    function split(node) {
      Array.from(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var s = document.createElement('span');
            s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part;
            frag.appendChild(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) split(child);
      });
    }
    if (!reduced) split(h1);
  });
  if (reduced) return;
  // Particles in every hero
  document.querySelectorAll('.hero').forEach(function (hero) {
    var box = document.createElement('div'); box.className = 'particles'; box.setAttribute('aria-hidden', 'true');
    for (var n = 0; n < 24; n++) {
      var p = document.createElement('i');
      var size = 4 + Math.random() * 9;
      p.style.width = p.style.height = size + 'px';
      p.style.left = (Math.random() * 100) + '%';
      p.style.bottom = (-4 + Math.random() * 26) + '%';
      p.style.animationDuration = (6 + Math.random() * 8) + 's';
      p.style.animationDelay = (-Math.random() * 10) + 's';
      box.appendChild(p);
    }
    hero.appendChild(box);
  });
  // 3D scene: mouse parallax on desktop, gentle auto-sway on touch
  var scene = document.querySelector('.scene-inner');
  if (scene) {
    var tx = 0, ty = 0, cx = 0, cy = 0, fine = window.matchMedia('(pointer:fine)').matches;
    if (fine) {
      var heroEl = scene.closest('.hero');
      heroEl.addEventListener('mousemove', function (e) {
        var r = heroEl.getBoundingClientRect();
        ty = ((e.clientX - r.left) / r.width - 0.5) * 17;
        tx = -((e.clientY - r.top) / r.height - 0.5) * 12;
      });
      heroEl.addEventListener('mouseleave', function () { tx = 0; ty = 0; });
    }
    (function loop(t) {
      if (!fine) { ty = Math.sin(t / 1900) * 8; tx = Math.cos(t / 2400) * 4.5; }
      cx += (tx - cx) * 0.065; cy += (ty - cy) * 0.065;
      scene.style.transform = 'rotateX(' + cx.toFixed(2) + 'deg) rotateY(' + cy.toFixed(2) + 'deg)';
      requestAnimationFrame(loop);
    })(0);
  }
  // Stronger card tilt
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('tilting');
        card.style.transform = 'perspective(950px) rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg) translateY(-7px) scale(1.015)';
      });
    });
    // Magnetic primary buttons
    document.querySelectorAll('.btn-primary,.btn-white').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.16) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.22) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }
  // Photo parallax on scroll (transform only)
  var photos = document.querySelectorAll('.hero-photo img,[data-parallax]');
  if (photos.length) {
    var ticking = false;
    function update() {
      photos.forEach(function (img) {
        var r = img.parentElement.getBoundingClientRect();
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        img.style.transform = 'scale(1.14) translateY(' + (p * -26) + 'px)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
});
