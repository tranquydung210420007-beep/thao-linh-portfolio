/* ==========================================================================
   CỔ PHONG TÂN THỜI — Interactive Effects & Melodic Đàn Nguyệt Engine v2
   1. Google Sites iframe auto-detection & silk page transitions
   2. Gold leaf dust canvas + interactive cursor gold-ink sparkle trail
   3. Tactile moon-gold click ripple + sparkle burst on every click
   4. Mouse-responsive parallax Vietnamese clouds
   5. Expressive Melodic Vietnamese Đàn Nguyệt Web Audio synthesizer
      (pick transient, nhấn dây pitch grace, woody resonance, chamber echo,
       melodic Lưu Thủy pentatonic phrases on every pluck + full recital piece)
   6. 3D card tilt + cursor-following gold spotlight
   7. Scroll reveal, progress thread, competency bars & Lightbox
   8. Per-page interactive widgets (Folder tree, Prompt tabs/slider, Accordions, Flip cards)
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. EMBEDDED MODE & SMART ROUTING + SILK PAGE TRANSITIONS ---------- */
  const isEmbedded = (() => {
    try {
      return window.self !== window.top;
    } catch (_) {
      return true;
    }
  })();

  if (isEmbedded) {
    document.body.classList.add('is-embedded');
  }

  function initEmbedQuickNav() {
    if (!isEmbedded) return;
    const wrapper = document.querySelector('main.page-wrapper');
    if (!wrapper || wrapper.querySelector('.embed-quick-nav')) return;

    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const items = [
      { key: 'home', local: 'index.html', label: '✿ Giới thiệu' },
      { key: 'du-an', local: 'du-an.html', label: '◈ Dự án' },
      { sep: true },
      { key: 'bai-1', local: 'bai-1.html', label: '01' },
      { key: 'bai-2', local: 'bai-2.html', label: '02' },
      { key: 'bai-3', local: 'bai-3.html', label: '03' },
      { key: 'bai-4', local: 'bai-4.html', label: '04' },
      { key: 'bai-5', local: 'bai-5.html', label: '05' },
      { key: 'bai-6', local: 'bai-6.html', label: '06' },
      { sep: true },
      { key: 'tong-ket', local: 'tong-ket.html', label: '✦ Tổng kết' }
    ];

    const nav = document.createElement('nav');
    nav.className = 'embed-quick-nav';
    nav.setAttribute('aria-label', 'Điều hướng nhanh Portfolio');
    nav.innerHTML = items.map((it) => {
      if (it.sep) return '<span class="embed-quick-nav-sep" aria-hidden="true"></span>';
      const isCur = currentFile === it.local || (currentFile === '' && it.local === 'index.html');
      return `<a data-page="${it.key}" href="${it.local}" class="${isCur ? 'active' : ''}">${it.label}</a>`;
    }).join('');

    wrapper.insertBefore(nav, wrapper.firstChild);
  }

  function initBackToTop() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top-btn';
    btn.setAttribute('aria-label', 'Lên đầu trang');
    btn.title = 'Lên đầu trang';
    btn.textContent = '↑';
    document.body.appendChild(btn);

    const toggleVis = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      btn.classList.toggle('is-visible', y > 360);
    };
    window.addEventListener('scroll', toggleVis, { passive: true });
    toggleVis();

    btn.addEventListener('click', () => {
      DanNguyetAudio.playSoftTick();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  let transitionVeil = null;

  function initPageTransitionVeil() {
    transitionVeil = document.createElement('div');
    transitionVeil.className = 'page-transition-veil';
    transitionVeil.setAttribute('aria-hidden', 'true');
    transitionVeil.innerHTML = `<div class="veil-emblem">TL</div>`;
    document.body.appendChild(transitionVeil);

    // Reveal page smoothly on load
    requestAnimationFrame(() => {
      setTimeout(() => {
        transitionVeil.classList.add('is-hidden');
      }, 90);
    });

    // Ensure back/forward browser cache restores visibility
    window.addEventListener('pageshow', () => {
      if (transitionVeil) {
        transitionVeil.classList.remove('is-entering');
        transitionVeil.classList.add('is-hidden');
      }
    });
  }

  function wirePortfolioLinks() {
    const cfg = window.PORTFOLIO_CONFIG;
    if (!cfg) return;
    const baseDir = window.location.href.replace(/[^/]*(\?.*)?(#.*)?$/, '');

    document.querySelectorAll('[data-page]').forEach((el) => {
      const key = el.getAttribute('data-page');
      const info = cfg.pages[key];
      if (!info) return;

      // Resolve full URL on the current origin (works identically on localhost & GitHub Pages inside Google Sites iframe)
      const destUrl = baseDir + info.local;
      el.setAttribute('href', destUrl);
      el.removeAttribute('target');

      el.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        DanNguyetAudio.playTransitionChime();

        // Inside Google Sites iframe: let the native <a href> navigate immediately
        // without preventDefault() or a blocking veil so it can NEVER get blocked or stuck!
        if (isEmbedded) {
          return;
        }

        // Standalone (local / direct GitHub Pages): play smooth silk curtain before navigating
        e.preventDefault();
        if (transitionVeil) {
          transitionVeil.classList.remove('is-hidden');
          transitionVeil.classList.add('is-entering');
          setTimeout(() => {
            transitionVeil.classList.remove('is-entering');
            transitionVeil.classList.add('is-hidden');
          }, 1200);
        }
        setTimeout(() => {
          window.location.assign(destUrl);
        }, 210);
      });
    });
  }

  /* ---------- 2. TACTILE MOON-GOLD CLICK RIPPLES & SPARKLE BURST ---------- */
  function initClickRipples() {
    document.addEventListener('pointerdown', (e) => {
      // Ripple ring
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);

      // 7 golden ink sparks radiating outward
      const sparkCount = 7;
      for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement('span');
        spark.className = 'click-spark';
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45;
        const dist = 22 + Math.random() * 26;
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty('--sx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty('--sy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 650);
      }

      // Delicate micro-chime when clicking interactive UI controls
      const interactive = e.target.closest('button, .filter-btn, .prompt-tab-btn, .tree-row, .anatomy-part, .accordion-trigger');
      if (interactive && !interactive.closest('.audio-dock')) {
        DanNguyetAudio.playSoftTick();
      }
    });
  }

  /* ---------- 3. MOBILE NAV TOGGLE ---------- */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });
    }
  }

  /* ---------- 4. TOP READING PROGRESS THREAD ---------- */
  function initReadingProgress() {
    const bar = document.querySelector('.reading-progress');
    if (!bar) return;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- 5. FLOATING GOLD LEAF DUST + CURSOR GOLD TRAIL CANVAS ---------- */
  function initGoldDust() {
    const canvas = document.getElementById('gold-dust-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particles = [];
    const trail = [];
    const COUNT = Math.min(54, Math.floor(window.innerWidth / 26));

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.9 + 0.6,
        vy: -(Math.random() * 0.28 + 0.08),
        vx: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.55 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.006
      });
    }

    let lastTrail = 0;
    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastTrail < 28) return;
      lastTrail = now;
      trail.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        r: Math.random() * 2.1 + 0.9,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.25 - Math.random() * 0.4,
        life: 1
      });
      if (trail.length > 36) trail.shift();
    }, { passive: true });

    function tick() {
      ctx.clearRect(0, 0, width, height);

      // Ambient gold leaf dust
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase) * 0.12;
        p.y += p.vy;
        p.phase += p.speed;
        const glowAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.phase * 2));

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 224, 178, ${glowAlpha.toFixed(3)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(226, 197, 131, 0.7)';
        ctx.fill();
      }

      // Interactive cursor gold-ink sparkle trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.028;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r * t.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 241, 199, ${(t.life * 0.65).toFixed(3)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(226, 197, 131, 0.9)';
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ---------- 6. PARALLAX CLOUDS ---------- */
  function initParallaxClouds() {
    const clouds = document.querySelectorAll('.cloud-svg');
    if (!clouds.length) return;
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      clouds.forEach((c, idx) => {
        const depth = (idx + 1) * 10;
        c.style.marginLeft = `${(-nx * depth).toFixed(1)}px`;
        c.style.marginTop = `${(-ny * depth * 0.7).toFixed(1)}px`;
      });
    }, { passive: true });
  }

  /* ---------- 7. EXPRESSIVE MELODIC VIETNAMESE ĐÀN NGUYỆT SYNTHESIZER ---------- */
  const DanNguyetAudio = (() => {
    let ctx = null;
    let masterBus = null;
    let echoInput = null;
    let enabled = true;
    let isPlayingRecital = false;
    let recitalTimers = [];

    // D Major Pentatonic (Ngũ cung cổ phong: D, E, G, A, B, D5, E5, G5, A5)
    const NOTE = {
      A3: 220.00,
      B3: 246.94,
      D4: 293.66,
      E4: 329.63,
      G4: 392.00,
      A4: 440.00,
      B4: 493.88,
      D5: 587.33,
      E5: 659.25,
      G5: 783.99,
      A5: 880.00
    };

    // Lyrical Vietnamese motif for interactive string plucks (each pluck progresses the melody!)
    const STRING_1_MELODY = [
      { f: NOTE.D4, grace: NOTE.E4, bass: NOTE.A3 },
      { f: NOTE.G4, grace: null },
      { f: NOTE.A4, grace: NOTE.B4 },
      { f: NOTE.D5, grace: NOTE.E5, bass: NOTE.D4 },
      { f: NOTE.B4, grace: NOTE.A4 },
      { f: NOTE.A4, grace: null },
      { f: NOTE.G4, grace: NOTE.E4, bass: NOTE.D4 },
      { f: NOTE.E4, grace: NOTE.G4 },
      { f: NOTE.D4, grace: null, bass: NOTE.A3 }
    ];

    const STRING_2_MELODY = [
      { f: NOTE.A4, grace: NOTE.B4, bass: NOTE.D4 },
      { f: NOTE.D5, grace: null },
      { f: NOTE.E5, grace: NOTE.G5 },
      { f: NOTE.D5, grace: NOTE.B4, bass: NOTE.G4 },
      { f: NOTE.A4, grace: NOTE.G4 },
      { f: NOTE.B4, grace: NOTE.D5 },
      { f: NOTE.G4, grace: null, bass: NOTE.D4 },
      { f: NOTE.A4, grace: NOTE.B4 }
    ];

    // 5 Gentle, Soothing Cổ Phong Đàn Nguyệt Melodies
    const TRACKS = [
      {
        id: 'luu-thuy',
        title: 'Nguyệt Cầm Lưu Thủy',
        mood: 'Uyển chuyển, thanh thoát dưới trăng',
        durationMs: 15200,
        notes: [
          { t: 0,     f: NOTE.D4, dur: 2.0, vol: 0.19, bass: NOTE.A3, str: 0 },
          { t: 480,   f: NOTE.E4, dur: 1.5, vol: 0.15, str: 0 },
          { t: 840,   f: NOTE.G4, dur: 1.9, vol: 0.19, grace: NOTE.A4, str: 1 },
          { t: 1420,  f: NOTE.A4, dur: 2.2, vol: 0.20, bass: NOTE.D4, bend: true, str: 1 },
          { t: 2140,  f: NOTE.B4, dur: 1.5, vol: 0.17, str: 1 },
          { t: 2540,  f: NOTE.A4, dur: 1.6, vol: 0.16, str: 0 },
          { t: 2960,  f: NOTE.G4, dur: 2.3, vol: 0.19, bass: NOTE.D4, str: 0 },
          { t: 3820,  f: NOTE.A4, dur: 1.5, vol: 0.17, str: 0 },
          { t: 4220,  f: NOTE.B4, dur: 1.5, vol: 0.18, str: 1 },
          { t: 4620,  f: NOTE.D5, dur: 2.4, vol: 0.21, bass: NOTE.G4, grace: NOTE.E5, bend: true, str: 1 },
          { t: 5480,  f: NOTE.E5, dur: 1.7, vol: 0.18, str: 1 },
          { t: 5980,  f: NOTE.D5, dur: 1.6, vol: 0.17, str: 1 },
          { t: 6420,  f: NOTE.B4, dur: 1.7, vol: 0.17, grace: NOTE.A4, str: 0 },
          { t: 6960,  f: NOTE.A4, dur: 2.5, vol: 0.20, bass: NOTE.D4, bend: true, str: 0 },
          { t: 7980,  f: NOTE.E5, dur: 1.6, vol: 0.18, str: 1 },
          { t: 8460,  f: NOTE.D5, dur: 1.8, vol: 0.18, bass: NOTE.G4, str: 1 },
          { t: 9120,  f: NOTE.B4, dur: 1.6, vol: 0.16, str: 0 },
          { t: 9580,  f: NOTE.A4, dur: 1.9, vol: 0.18, bass: NOTE.D4, str: 0 },
          { t: 10220, f: NOTE.G4, dur: 1.7, vol: 0.16, grace: NOTE.E4, str: 0 },
          { t: 10940, f: NOTE.E4, dur: 1.7, vol: 0.15, str: 0 },
          { t: 11460, f: NOTE.G4, dur: 1.8, vol: 0.17, str: 1 },
          { t: 12040, f: NOTE.A4, dur: 2.0, vol: 0.18, grace: NOTE.B4, str: 1 },
          { t: 12840, f: NOTE.G4, dur: 1.7, vol: 0.16, str: 0 },
          { t: 13460, f: NOTE.D4, dur: 3.2, vol: 0.21, bass: NOTE.A3, bend: true, str: 0 },
          { t: 13840, f: NOTE.D5, dur: 3.0, vol: 0.13, str: 1 }
        ]
      },
      {
        id: 'trang-thu',
        title: 'Trăng Thu Sông Hương',
        mood: 'Chậm rãi, trầm ấm, sâu lắng cố đô',
        durationMs: 16400,
        notes: [
          { t: 0,     f: NOTE.A3, dur: 2.6, vol: 0.18, str: 0 },
          { t: 620,   f: NOTE.D4, dur: 2.4, vol: 0.19, bend: true, str: 0 },
          { t: 1480,  f: NOTE.E4, dur: 1.8, vol: 0.16, str: 0 },
          { t: 2120,  f: NOTE.G4, dur: 2.5, vol: 0.19, bass: NOTE.D4, grace: NOTE.E4, str: 1 },
          { t: 3180,  f: NOTE.A4, dur: 2.6, vol: 0.20, bend: true, str: 1 },
          { t: 4280,  f: NOTE.G4, dur: 1.9, vol: 0.16, str: 0 },
          { t: 4980,  f: NOTE.E4, dur: 2.4, vol: 0.18, bass: NOTE.A3, str: 0 },
          { t: 6040,  f: NOTE.D4, dur: 2.6, vol: 0.18, str: 0 },
          { t: 7060,  f: NOTE.A4, dur: 2.2, vol: 0.19, bass: NOTE.D4, grace: NOTE.B4, str: 1 },
          { t: 8140,  f: NOTE.D5, dur: 2.6, vol: 0.19, bend: true, str: 1 },
          { t: 9320,  f: NOTE.B4, dur: 2.0, vol: 0.17, str: 1 },
          { t: 10060, f: NOTE.A4, dur: 2.3, vol: 0.18, bass: NOTE.G4, grace: NOTE.G4, str: 0 },
          { t: 11220, f: NOTE.G4, dur: 2.1, vol: 0.17, str: 0 },
          { t: 12120, f: NOTE.E4, dur: 2.2, vol: 0.16, bass: NOTE.A3, str: 0 },
          { t: 13260, f: NOTE.D4, dur: 3.4, vol: 0.20, bass: NOTE.A3, bend: true, str: 0 },
          { t: 13960, f: NOTE.A4, dur: 3.0, vol: 0.12, str: 1 }
        ]
      },
      {
        id: 'may-troi',
        title: 'Mây Trôi Cố Đô',
        mood: 'Nhẹ bẫng, rải âm êm ái như mây lướt',
        durationMs: 15600,
        notes: [
          { t: 0,     f: NOTE.D4, dur: 2.2, vol: 0.17, str: 0 },
          { t: 380,   f: NOTE.A4, dur: 2.2, vol: 0.16, str: 1 },
          { t: 760,   f: NOTE.D5, dur: 2.4, vol: 0.18, str: 1 },
          { t: 1540,  f: NOTE.E5, dur: 2.0, vol: 0.17, grace: NOTE.D5, str: 1 },
          { t: 2340,  f: NOTE.B4, dur: 2.1, vol: 0.17, bass: NOTE.G4, str: 0 },
          { t: 3120,  f: NOTE.A4, dur: 2.2, vol: 0.17, str: 0 },
          { t: 3920,  f: NOTE.G4, dur: 2.3, vol: 0.18, bass: NOTE.D4, str: 0 },
          { t: 4320,  f: NOTE.B4, dur: 2.1, vol: 0.15, str: 1 },
          { t: 4720,  f: NOTE.D5, dur: 2.4, vol: 0.18, str: 1 },
          { t: 5620,  f: NOTE.A4, dur: 2.0, vol: 0.17, str: 0 },
          { t: 6380,  f: NOTE.B4, dur: 2.2, vol: 0.18, grace: NOTE.D5, bend: true, str: 1 },
          { t: 7420,  f: NOTE.E5, dur: 2.3, vol: 0.18, bass: NOTE.A4, str: 1 },
          { t: 8420,  f: NOTE.D5, dur: 2.0, vol: 0.17, str: 1 },
          { t: 9180,  f: NOTE.B4, dur: 2.0, vol: 0.16, str: 0 },
          { t: 9940,  f: NOTE.A4, dur: 2.4, vol: 0.18, bass: NOTE.D4, str: 0 },
          { t: 10860, f: NOTE.G4, dur: 2.1, vol: 0.16, str: 0 },
          { t: 11640, f: NOTE.E4, dur: 2.1, vol: 0.15, str: 0 },
          { t: 12440, f: NOTE.D4, dur: 3.2, vol: 0.18, bass: NOTE.A3, str: 0 },
          { t: 12900, f: NOTE.A4, dur: 3.0, vol: 0.14, str: 1 },
          { t: 13360, f: NOTE.D5, dur: 3.0, vol: 0.13, str: 1 }
        ]
      },
      {
        id: 'hoa-sen',
        title: 'Hoa Sen Đêm Tĩnh',
        mood: 'Thiền vị, khoan thai, dịu tâm khi đọc',
        durationMs: 16800,
        notes: [
          { t: 0,     f: NOTE.G4, dur: 2.8, vol: 0.17, bass: NOTE.D4, str: 0 },
          { t: 1180,  f: NOTE.A4, dur: 2.6, vol: 0.16, str: 1 },
          { t: 2360,  f: NOTE.B4, dur: 2.8, vol: 0.18, bend: true, str: 1 },
          { t: 3740,  f: NOTE.A4, dur: 2.4, vol: 0.16, str: 0 },
          { t: 4860,  f: NOTE.G4, dur: 2.8, vol: 0.17, bass: NOTE.D4, str: 0 },
          { t: 6280,  f: NOTE.E4, dur: 2.5, vol: 0.15, str: 0 },
          { t: 7460,  f: NOTE.D4, dur: 3.0, vol: 0.18, bass: NOTE.A3, str: 0 },
          { t: 9040,  f: NOTE.A4, dur: 2.6, vol: 0.17, grace: NOTE.G4, str: 1 },
          { t: 10360, f: NOTE.D5, dur: 2.9, vol: 0.18, bass: NOTE.G4, bend: true, str: 1 },
          { t: 11840, f: NOTE.B4, dur: 2.4, vol: 0.16, str: 1 },
          { t: 13040, f: NOTE.A4, dur: 2.6, vol: 0.16, str: 0 },
          { t: 14280, f: NOTE.G4, dur: 3.4, vol: 0.18, bass: NOTE.D4, bend: true, str: 0 }
        ]
      },
      {
        id: 'gio-tho',
        title: 'Gió Nhẹ Trang Thơ',
        mood: 'Trong trẻo, sáng trong, nhẹ nhàng',
        durationMs: 14800,
        notes: [
          { t: 0,     f: NOTE.D5, dur: 1.8, vol: 0.18, bass: NOTE.D4, str: 1 },
          { t: 440,   f: NOTE.B4, dur: 1.5, vol: 0.16, str: 1 },
          { t: 840,   f: NOTE.A4, dur: 1.7, vol: 0.17, str: 0 },
          { t: 1320,  f: NOTE.B4, dur: 1.6, vol: 0.17, grace: NOTE.D5, str: 1 },
          { t: 1880,  f: NOTE.E5, dur: 2.1, vol: 0.19, bass: NOTE.G4, str: 1 },
          { t: 2680,  f: NOTE.D5, dur: 1.6, vol: 0.17, str: 1 },
          { t: 3160,  f: NOTE.B4, dur: 1.6, vol: 0.16, str: 0 },
          { t: 3640,  f: NOTE.A4, dur: 2.0, vol: 0.18, bass: NOTE.D4, str: 0 },
          { t: 4460,  f: NOTE.G4, dur: 1.6, vol: 0.16, str: 0 },
          { t: 4920,  f: NOTE.A4, dur: 1.6, vol: 0.17, str: 0 },
          { t: 5400,  f: NOTE.B4, dur: 1.9, vol: 0.18, bass: NOTE.G4, str: 1 },
          { t: 6160,  f: NOTE.D5, dur: 1.9, vol: 0.19, grace: NOTE.E5, str: 1 },
          { t: 6960,  f: NOTE.G5, dur: 2.1, vol: 0.17, bass: NOTE.D4, str: 1 },
          { t: 7820,  f: NOTE.E5, dur: 1.6, vol: 0.16, str: 1 },
          { t: 8340,  f: NOTE.D5, dur: 1.8, vol: 0.17, str: 1 },
          { t: 9040,  f: NOTE.B4, dur: 1.6, vol: 0.16, str: 0 },
          { t: 9560,  f: NOTE.A4, dur: 1.9, vol: 0.18, bass: NOTE.D4, str: 0 },
          { t: 10340, f: NOTE.G4, dur: 1.7, vol: 0.16, str: 0 },
          { t: 10960, f: NOTE.E4, dur: 1.7, vol: 0.15, str: 0 },
          { t: 11580, f: NOTE.G4, dur: 1.8, vol: 0.17, str: 1 },
          { t: 12260, f: NOTE.A4, dur: 1.9, vol: 0.18, str: 1 },
          { t: 13040, f: NOTE.D5, dur: 3.0, vol: 0.19, bass: NOTE.D4, bend: true, str: 1 }
        ]
      }
    ];

    let activeTrackId = null;
    let s1Idx = 0;
    let s2Idx = 0;

    function ensureContext() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();

        // Warm master compressor + stereo acoustic chamber echo
        masterBus = ctx.createGain();
        masterBus.gain.value = 0.85;

        const delayL = ctx.createDelay(1.0);
        const delayR = ctx.createDelay(1.0);
        delayL.delayTime.value = 0.24;
        delayR.delayTime.value = 0.37;

        const fbL = ctx.createGain();
        const fbR = ctx.createGain();
        fbL.gain.value = 0.26;
        fbR.gain.value = 0.22;

        const wetFilter = ctx.createBiquadFilter();
        wetFilter.type = 'lowpass';
        wetFilter.frequency.value = 1850;

        const wetGain = ctx.createGain();
        wetGain.gain.value = 0.32;

        echoInput = ctx.createGain();
        echoInput.connect(delayL);
        echoInput.connect(delayR);
        delayL.connect(fbL);
        fbL.connect(delayR);
        delayR.connect(fbR);
        fbR.connect(delayL);

        delayL.connect(wetFilter);
        delayR.connect(wetFilter);
        wetFilter.connect(wetGain);
        wetGain.connect(masterBus);

        masterBus.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      return ctx;
    }

    function synthLuteNote(freq, opts = {}) {
      if (!enabled) return;
      const ac = ensureContext();
      if (!ac) return;

      const now = ac.currentTime + (opts.delaySec || 0);
      const dur = opts.dur || 1.9;
      const vol = opts.vol || 0.2;
      const bend = Boolean(opts.bend);

      // 1. Woody silk-string harmonic stack
      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const osc3 = ac.createOscillator();
      const osc4 = ac.createOscillator();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc3.type = 'triangle';
      osc4.type = 'sine';

      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc3.frequency.setValueAtTime(freq * 3, now);
      osc4.frequency.setValueAtTime(freq * 4, now);

      // Authentic Vietnamese "nhấn dây / rung dây" pitch expression
      if (bend) {
        osc1.frequency.exponentialRampToValueAtTime(freq * 1.022, now + 0.14);
        osc1.frequency.exponentialRampToValueAtTime(freq * 0.997, now + 0.36);
        osc1.frequency.exponentialRampToValueAtTime(freq * 1.005, now + 0.56);
        osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.85);
      } else {
        osc1.frequency.exponentialRampToValueAtTime(freq * 1.008, now + 0.05);
        osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.18);
      }

      const g2 = ac.createGain(); g2.gain.value = 0.34;
      const g3 = ac.createGain(); g3.gain.value = 0.14;
      const g4 = ac.createGain(); g4.gain.value = 0.05;

      // 2. Moon-lute round wooden body resonance + dynamic pluck lowpass
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3400, now);
      lp.frequency.exponentialRampToValueAtTime(680, now + dur * 0.78);
      lp.Q.value = 1.4;

      const bodyRes = ac.createBiquadFilter();
      bodyRes.type = 'peaking';
      bodyRes.frequency.value = 520;
      bodyRes.Q.value = 2.2;
      bodyRes.gain.value = 4.5;

      const env = ac.createGain();
      env.gain.setValueAtTime(0.0008, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.01);
      env.gain.exponentialRampToValueAtTime(vol * 0.42, now + 0.24);
      env.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc1.connect(lp);
      osc2.connect(g2); g2.connect(lp);
      osc3.connect(g3); g3.connect(lp);
      osc4.connect(g4); g4.connect(lp);

      lp.connect(bodyRes);
      bodyRes.connect(env);
      env.connect(masterBus);
      env.connect(echoInput);

      // 3. Delicate plectrum (móng gảy) attack transient
      const bufSize = Math.floor(ac.sampleRate * 0.022);
      const noiseBuf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
      }
      const noise = ac.createBufferSource();
      noise.buffer = noiseBuf;
      const noiseFilter = ac.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = Math.min(2800, freq * 3.5);
      noiseFilter.Q.value = 2.0;
      const noiseGain = ac.createGain();
      noiseGain.gain.value = vol * 0.28;
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterBus);

      osc1.start(now); osc2.start(now); osc3.start(now); osc4.start(now);
      noise.start(now);

      osc1.stop(now + dur + 0.05);
      osc2.stop(now + dur + 0.05);
      osc3.stop(now + dur + 0.05);
      osc4.stop(now + dur + 0.05);
      noise.stop(now + 0.03);
    }

    // Play a graceful melodic pluck on string 0 or 1
    function pluckMelodicString(stringIdx) {
      if (!enabled) return;
      const seq = stringIdx === 0 ? STRING_1_MELODY : STRING_2_MELODY;
      const step = stringIdx === 0 ? seq[s1Idx++ % seq.length] : seq[s2Idx++ % seq.length];

      if (step.grace) {
        // Traditional Vietnamese luyến láy (grace note leading swiftly into main note)
        synthLuteNote(step.grace, { dur: 0.45, vol: 0.11, delaySec: 0 });
        synthLuteNote(step.f, { dur: 2.0, vol: 0.22, bend: true, delaySec: 0.075 });
      } else {
        synthLuteNote(step.f, { dur: 1.9, vol: 0.21, bend: Math.random() > 0.45 });
      }

      if (step.bass) {
        synthLuteNote(step.bass, { dur: 2.4, vol: 0.11, delaySec: 0.02 });
      }
    }

    // Play a short 4-note lyrical strum when clicking the lute body
    function playLuteFlourish() {
      if (!enabled) return;
      const motif = [
        { f: NOTE.D4, t: 0, vol: 0.18, s: 0 },
        { f: NOTE.G4, t: 0.14, vol: 0.20, s: 0 },
        { f: NOTE.A4, t: 0.28, vol: 0.22, s: 1 },
        { f: NOTE.D5, t: 0.44, vol: 0.24, bend: true, s: 1 }
      ];
      motif.forEach((m) => {
        synthLuteNote(m.f, { dur: 2.1, vol: m.vol, bend: m.bend, delaySec: m.t });
        setTimeout(() => {
          const el = document.getElementById(m.s === 0 ? 'lute-string-1' : 'lute-string-2');
          vibrateString(el);
        }, m.t * 1000);
      });
    }

    // Gentle 2-note chime on page transitions
    function playTransitionChime() {
      if (!enabled) return;
      synthLuteNote(NOTE.A4, { dur: 0.9, vol: 0.12, delaySec: 0 });
      synthLuteNote(NOTE.D5, { dur: 1.1, vol: 0.13, delaySec: 0.09 });
    }

    // Ultra-subtle tactile pluck for buttons/tabs
    function playSoftTick() {
      if (!enabled) return;
      const pool = [NOTE.G4, NOTE.A4, NOTE.B4, NOTE.D5];
      const f = pool[Math.floor(Math.random() * pool.length)];
      synthLuteNote(f, { dur: 0.55, vol: 0.065 });
    }

    function stopRecital() {
      recitalTimers.forEach((id) => clearTimeout(id));
      recitalTimers = [];
      isPlayingRecital = false;
      activeTrackId = null;
      updateDockUI();
    }

    function playTrack(trackId) {
      const track = TRACKS.find((t) => t.id === trackId) || TRACKS[0];
      if (isPlayingRecital && activeTrackId === track.id) {
        stopRecital();
        return;
      }
      stopRecital();
      if (!enabled) enabled = true;
      isPlayingRecital = true;
      activeTrackId = track.id;
      updateDockUI();

      track.notes.forEach((n) => {
        const id = setTimeout(() => {
          if (!enabled || !isPlayingRecital || activeTrackId !== track.id) return;
          if (n.grace) {
            synthLuteNote(n.grace, { dur: 0.42, vol: n.vol * 0.5 });
            synthLuteNote(n.f, { dur: n.dur, vol: n.vol, bend: n.bend, delaySec: 0.075 });
          } else {
            synthLuteNote(n.f, { dur: n.dur, vol: n.vol, bend: n.bend });
          }
          if (n.bass) {
            synthLuteNote(n.bass, { dur: n.dur + 0.55, vol: n.vol * 0.45, delaySec: 0.015 });
          }
          const strEl = document.getElementById(n.str === 0 ? 'lute-string-1' : 'lute-string-2');
          vibrateString(strEl);
        }, n.t);
        recitalTimers.push(id);
      });

      const endTimer = setTimeout(() => {
        if (activeTrackId === track.id) {
          isPlayingRecital = false;
          activeTrackId = null;
          updateDockUI();
        }
      }, track.durationMs + 800);
      recitalTimers.push(endTimer);
    }

    function toggle() {
      enabled = !enabled;
      if (!enabled) stopRecital();
      updateDockUI();
      if (enabled) pluckMelodicString(0);
    }

    function updateDockUI() {
      const btn = document.getElementById('audio-toggle-btn');
      const label = document.getElementById('audio-toggle-label');
      const melodyBtn = document.getElementById('audio-melody-btn');
      if (btn && label) {
        btn.classList.toggle('is-on', enabled);
        label.textContent = enabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
      }
      if (melodyBtn) {
        const active = TRACKS.find((t) => t.id === activeTrackId);
        melodyBtn.classList.toggle('is-on', isPlayingRecital);
        melodyBtn.textContent = active ? `♪ ${active.title} ▾` : '♪ Chọn khúc (5 bài) ▾';
      }
      document.querySelectorAll('.music-track-btn').forEach((item) => {
        const isCurrent = isPlayingRecital && item.dataset.trackId === activeTrackId;
        item.classList.toggle('is-playing', isCurrent);
      });
    }

    return {
      TRACKS,
      pluckMelodicString,
      playLuteFlourish,
      playTransitionChime,
      playSoftTick,
      playTrack,
      stopRecital,
      toggle,
      updateDockUI,
      isEnabled: () => enabled
    };
  })();

  function initAudioDock() {
    const dock = document.querySelector('.audio-dock');
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const melodyBtn = document.getElementById('audio-melody-btn');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => DanNguyetAudio.toggle());
    }

    if (dock && melodyBtn) {
      // Build 5-track soothing music menu popover automatically across all 9 pages
      const menu = document.createElement('div');
      menu.className = 'music-menu';
      menu.setAttribute('role', 'menu');
      menu.innerHTML = `
        <div class="music-menu-header">
          <span>✦ Nhạc Đàn Nguyệt (5 khúc)</span>
          <button type="button" class="music-stop-btn" id="music-stop-all">❚❚ Dừng</button>
        </div>
        ${DanNguyetAudio.TRACKS.map((t, i) => `
          <button type="button" class="music-track-btn" data-track-id="${t.id}" role="menuitem">
            <span class="music-track-num">0${i + 1}</span>
            <span class="music-track-info">
              <span class="music-track-title">${t.title}</span>
              <span class="music-track-mood">${t.mood}</span>
            </span>
          </button>
        `).join('')}
      `;
      dock.appendChild(menu);

      melodyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('open');
      });

      menu.querySelectorAll('.music-track-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          DanNguyetAudio.playTrack(btn.dataset.trackId);
        });
      });

      const stopBtn = menu.querySelector('#music-stop-all');
      if (stopBtn) {
        stopBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          DanNguyetAudio.stopRecital();
        });
      }

      document.addEventListener('click', (e) => {
        if (!dock.contains(e.target)) {
          menu.classList.remove('open');
        }
      });
    }

    if (dock) {
      // Collapsible toggle so the floating dock never blocks reading
      const collapseBtn = document.createElement('button');
      collapseBtn.type = 'button';
      collapseBtn.className = 'audio-collapse-btn';
      collapseBtn.setAttribute('aria-label', 'Thu gọn thanh âm thanh');
      collapseBtn.title = 'Thu gọn / Mở rộng thanh âm thanh';
      dock.appendChild(collapseBtn);

      const syncCollapsed = (collapsed) => {
        dock.classList.toggle('is-collapsed', collapsed);
        collapseBtn.textContent = collapsed ? '♪' : '−';
        collapseBtn.setAttribute('aria-label', collapsed ? 'Mở rộng thanh âm thanh' : 'Thu gọn thanh âm thanh');
        if (collapsed) {
          const openMenu = dock.querySelector('.music-menu');
          if (openMenu) openMenu.classList.remove('open');
        }
        try { sessionStorage.setItem('tl_audio_dock_collapsed', collapsed ? '1' : '0'); } catch (_) {}
      };

      let initCol = window.innerWidth <= 720;
      try {
        const saved = sessionStorage.getItem('tl_audio_dock_collapsed');
        if (saved !== null) initCol = saved === '1';
      } catch (_) {}
      syncCollapsed(initCol);

      collapseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        syncCollapsed(!dock.classList.contains('is-collapsed'));
      });
    }

    DanNguyetAudio.updateDockUI();
  }

  /* Physical damped SVG string vibration */
  function vibrateString(pathEl) {
    if (!pathEl) return;
    const x1 = parseFloat(pathEl.dataset.x1);
    const y1 = parseFloat(pathEl.dataset.y1);
    const x2 = parseFloat(pathEl.dataset.x2);
    const y2 = parseFloat(pathEl.dataset.y2);
    if (Number.isNaN(x1)) return;

    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    pathEl.classList.add('plucked');
    const start = performance.now();
    const duration = 820;

    function frame(now) {
      const t = (now - start) / duration;
      if (t >= 1) {
        pathEl.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
        pathEl.classList.remove('plucked');
        return;
      }
      const amp = Math.sin(t * Math.PI * 13) * Math.pow(1 - t, 1.7) * 15;
      const cx = mx + nx * amp;
      const cy = my + ny * amp;
      pathEl.setAttribute('d', `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initInteractiveLute() {
    const hits = document.querySelectorAll('.lute-string-hit');
    hits.forEach((hit, idx) => {
      const targetId = hit.getAttribute('data-target');
      const visual = document.getElementById(targetId);
      let lastTrigger = 0;

      const trigger = () => {
        const now = Date.now();
        if (now - lastTrigger < 170) return;
        lastTrigger = now;
        vibrateString(visual);
        DanNguyetAudio.pluckMelodicString(idx);
      };

      hit.addEventListener('pointerenter', trigger);
      hit.addEventListener('click', (e) => {
        e.stopPropagation();
        trigger();
      });
    });

    const luteWrap = document.querySelector('.lute-svg-wrap');
    if (luteWrap) {
      luteWrap.addEventListener('click', () => {
        DanNguyetAudio.playLuteFlourish();
      });
    }
  }

  /* ---------- 8. 3D TILT CARDS + CURSOR GOLD SPOTLIGHT ---------- */
  function initCardsAndSpotlight() {
    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        if (card.classList.contains('tilt-card')) {
          const rx = ((y / rect.height) - 0.5) * -7.5;
          const ry = ((x / rect.width) - 0.5) * 7.5;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }
      });

      card.addEventListener('pointerleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }

  /* ---------- 9. SCROLL REVEAL & SKILL BARS ---------- */
  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll('.reveal'));
    const showEl = (el) => {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      el.querySelectorAll('.skill-bar-fill[data-width]').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-width');
      });
    };

    if (!('IntersectionObserver' in window)) {
      targets.forEach(showEl);
      return;
    }

    const revealAboveViewport = () => {
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < vh + 40) {
          showEl(el);
        }
      });
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showEl(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    targets.forEach((el) => io.observe(el));
    window.addEventListener('scroll', revealAboveViewport, { passive: true });
    revealAboveViewport();
  }

  /* ---------- 10. GLOBAL IMAGE LIGHTBOX ---------- */
  function initLightbox() {
    const figures = document.querySelectorAll('.evidence-figure');
    if (!figures.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <button class="lightbox-close" aria-label="Đóng ảnh">&times;</button>
      <img class="lightbox-img" src="" alt="" />
      <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(overlay);

    const lbImg = overlay.querySelector('.lightbox-img');
    const lbCap = overlay.querySelector('.lightbox-caption');
    const closeBtn = overlay.querySelector('.lightbox-close');

    const close = () => overlay.classList.remove('open');

    figures.forEach((fig) => {
      fig.addEventListener('click', () => {
        const img = fig.querySelector('img');
        const cap = fig.querySelector('.evidence-caption');
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        lbCap.textContent = cap ? cap.textContent : (img.alt || '');
        overlay.classList.add('open');
        DanNguyetAudio.playSoftTick();
      });
    });

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ---------- 11. INTERACTIVE WIDGETS ---------- */
  function initProjectFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('[data-category]');
    if (!btns.length || !cards.length) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        cards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const show = cat === 'all' || cats.includes(cat);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  function initFolderTree() {
    const rows = document.querySelectorAll('.tree-row');
    const titleEl = document.getElementById('inspector-title');
    const levelEl = document.getElementById('inspector-level');
    const descEl = document.getElementById('inspector-desc');
    const ruleEl = document.getElementById('inspector-rule');
    if (!rows.length) return;

    rows.forEach((row) => {
      row.addEventListener('click', () => {
        rows.forEach((r) => r.classList.remove('selected'));
        row.classList.add('selected');

        const childList = row.nextElementSibling;
        if (childList && childList.classList.contains('tree-children')) {
          childList.classList.toggle('collapsed');
          row.classList.toggle('is-collapsed');
        }

        if (titleEl) titleEl.textContent = row.dataset.name || '';
        if (levelEl) levelEl.textContent = row.dataset.level || '';
        if (descEl) descEl.textContent = row.dataset.desc || '';
        if (ruleEl) ruleEl.textContent = row.dataset.rule || '';
      });
    });

    const parts = document.querySelectorAll('.anatomy-part');
    const anatomyInfo = document.getElementById('anatomy-explain');
    parts.forEach((p) => {
      p.addEventListener('click', () => {
        parts.forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        if (anatomyInfo) anatomyInfo.textContent = p.dataset.explain || '';
      });
    });
  }

  function initCopyQueries() {
    document.querySelectorAll('[data-copy-query]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-copy-query');
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = '✓ Đã sao chép';
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } catch (_) {}
      });
    });
  }

  function initPromptStudio() {
    // 1. Top-level Task Switcher (Tác vụ 1, 2, 3)
    const taskBtns = document.querySelectorAll('.task-switch-btn');
    const taskPanes = document.querySelectorAll('.task-pane');
    taskBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-task');
        taskBtns.forEach((b) => b.classList.remove('active'));
        taskPanes.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const el = document.getElementById(target);
        if (el) el.classList.add('active');
      });
    });

    // 2. Scoped Prompt Level Tabs (works independently inside each .task-pane or single container)
    document.querySelectorAll('.prompt-tabs').forEach((tabGroup) => {
      const scope = tabGroup.closest('.task-pane') || tabGroup.closest('.glass-card') || document;
      const tabs = tabGroup.querySelectorAll('.prompt-tab-btn');
      const panels = scope.querySelectorAll('.prompt-panel');
      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-tab');
          tabs.forEach((t) => t.classList.remove('active'));
          panels.forEach((p) => p.classList.remove('active'));
          tab.classList.add('active');
          const el = scope.querySelector(`#${CSS.escape(target)}`) || document.getElementById(target);
          if (el) el.classList.add('active');
        });
      });
    });

    // 3. Before / After Comparison Slider (+ optional task switcher)
    const slider = document.querySelector('.compare-range');
    const afterLayer = document.querySelector('.compare-after');
    const handle = document.querySelector('.compare-handle');
    if (slider && afterLayer && handle) {
      const sync = () => {
        const val = slider.value;
        afterLayer.style.clipPath = `inset(0 0 0 ${val}%)`;
        handle.style.left = `${val}%`;
      };
      slider.addEventListener('input', sync);
      sync();

      const beforeImg = document.getElementById('compare-before-img');
      const afterImg = document.getElementById('compare-after-img');
      const leftTag = document.querySelector('.compare-tag-left');
      const rightTag = document.querySelector('.compare-tag-right');
      document.querySelectorAll('[data-compare-before]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-compare-before]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (beforeImg) beforeImg.src = btn.getAttribute('data-compare-before');
          if (afterImg) afterImg.src = btn.getAttribute('data-compare-after');
          if (leftTag && btn.dataset.leftLabel) leftTag.textContent = btn.dataset.leftLabel;
          if (rightTag && btn.dataset.rightLabel) rightTag.textContent = btn.dataset.rightLabel;
        });
      });
    }
  }

  function initEssayAndAccordions() {
    document.querySelectorAll('[data-toggle-essay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-essay');
        const body = document.getElementById(id);
        if (!body) return;
        const isCollapsed = body.classList.toggle('collapsed');
        btn.textContent = isCollapsed ? 'Đọc toàn bộ ▾' : 'Thu gọn ▴';
      });
    });

    document.querySelectorAll('[data-font-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.essay-body').forEach((b) => b.classList.toggle('size-lg'));
        btn.textContent = document.querySelector('.essay-body.size-lg') ? 'Cỡ chữ: Lớn' : 'Cỡ chữ: Chuẩn';
      });
    });

    document.querySelectorAll('.accordion-trigger').forEach((trig) => {
      trig.addEventListener('click', () => {
        const item = trig.closest('.accordion-item');
        const panel = item.querySelector('.accordion-panel');
        const isOpen = item.classList.toggle('open');
        panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      });
    });
  }

  function initFlipCards() {
    document.querySelectorAll('.flip-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        DanNguyetAudio.pluckMelodicString(1);
      });
    });
  }

  /* ---------- BOOTSTRAP ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitionVeil();
    initEmbedQuickNav();
    wirePortfolioLinks();
    initBackToTop();
    initClickRipples();
    initMobileNav();
    initReadingProgress();
    initGoldDust();
    initParallaxClouds();
    initAudioDock();
    initInteractiveLute();
    initCardsAndSpotlight();
    initScrollReveal();
    initLightbox();
    initProjectFilters();
    initFolderTree();
    initCopyQueries();
    initPromptStudio();
    initEssayAndAccordions();
    initFlipCards();
  });
})();
