/* ============================================================
   ZETECH FRIENDS TRIBUTE — main.js
   Powers: starfield · scroll progress · reveal animations ·
           typewriter · footer year · nav state
   ============================================================ */

(function () {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. FOOTER YEAR ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. STARFIELD CANVAS ---------- */
  const canvas = $('#stars');

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    function makeStar() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        baseAlpha: Math.random() * 0.5 + 0.25,
        alpha: 0,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.04,
        driftY: (Math.random() - 0.5) * 0.04,
        gold: Math.random() > 0.78
      };
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width  = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width  = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((w * h) / 12000));
      stars = Array.from({ length: count }, makeStar);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.phase += s.speed;
        s.alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;

        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
        if (s.y < -4) s.y = h + 4;
        if (s.y > h + 4) s.y = -4;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(232, 199, 102, ${Math.max(0, s.alpha)})`
          : `rgba(238, 241, 248, ${Math.max(0, s.alpha)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener('resize', resize, { passive: true });

    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ---------- 3. SCROLL PROGRESS BAR ---------- */
  const progress = $('#progress');

  function updateProgress() {
    if (!progress) return;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = pct.toFixed(2) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  /* ---------- 4. SCROLL REVEAL ---------- */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = (idx * 90) + 'ms';
          el.classList.add('visible');
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- 5. TYPEWRITER ---------- */
  const typeEl = $('#type');

  if (typeEl && !reduceMotion) {
    const page = document.body.dataset.page || 'friends';

    const phrasesByPage = {
      friends: [
        'We came as classmates...',
        'We leave as brothers. 🤝',
        'Late nights & endless debugging. 💻',
        'Zetech University · Class of 2026 🎓',
        'The memories will last forever.'
      ],
      journey: [
        'Zetech University — where it all began.',
        'Late nights & endless debugging. 💻'
      ],
      gratitude: [
        'Thank you for everything. ❤'
      ]
    };

    const phrases = phrasesByPage[page] || phrasesByPage.friends;

    let phraseIdx  = 0;
    let charIdx    = 0;
    let deleting   = false;
    let timerId    = null;

    const TYPE_SPEED   = 70;
    const DELETE_SPEED = 38;
    const HOLD_FULL    = 1800;
    const HOLD_EMPTY   = 380;

    function tick() {
      const current = phrases[phraseIdx];
      const speed   = deleting ? DELETE_SPEED : TYPE_SPEED;
      const step    = deleting ? -1 : 1;

      charIdx += step;
      charIdx = Math.max(0, Math.min(current.length, charIdx));
      typeEl.textContent = current.slice(0, charIdx);

      let delay = speed;

      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = HOLD_FULL;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = HOLD_EMPTY;
      }

      timerId = setTimeout(tick, delay);
    }

    timerId = setTimeout(tick, 700);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(timerId);
      } else {
        clearTimeout(timerId);
        timerId = setTimeout(tick, 400);
      }
    });
  } else if (typeEl) {
    const page = document.body.dataset.page || 'friends';
    typeEl.textContent =
      page === 'gratitude'
        ? 'Thank you for everything. ❤'
        : 'We came as classmates. We leave as brothers.';
  }

  /* ---------- 6. NAV STATE ON SCROLL ---------- */
  const nav = $('.nav');

  if (nav) {
    function updateNav() {
      const y = window.scrollY;
      if (y > 30) nav.classList.add('nav-scrolled');
      else nav.classList.remove('nav-scrolled');
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ---------- 7. HERO PARALLAX (subtle) ---------- */
  const hero = $('.hero');

  if (hero && !reduceMotion) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          hero.style.transform = `translateY(${y * 0.18}px)`;
          hero.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.9)));
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- 8. CONSOLE SIGNATURE ---------- */
  console.log(
    '%cJohn Ndegwa Macharia  ·  Zetech University',
    'color:#e8c766;font-size:13px;font-weight:600;'
  );
  console.log(
    '%cBuilt with HTML · CSS · JavaScript · Python',
    'color:#b8c0d6;font-size:11px;'
  );

})();

  /* ---------- 11. HAMBURGER MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    // Toggle menu when hamburger is clicked
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }