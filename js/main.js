/* =========================================================
   Site interactions: language/theme, nav, reveals, counters,
   Brownian-path hero, spotlight cards, project filters,
   photo lightbox, copy-to-clipboard.
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  const reduce = () => reduceMQ.matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  /* ---------- Language ---------- */
  const langListeners = [];
  const lang = () => (root.dataset.lang === 'zh' ? 'zh' : 'en');
  const TITLES = {
    en: 'Chenyi He (Shirley) · Maths, finance & a little choreography',
    zh: 'Chenyi He · 数学、金融，和一点点舞台'
  };
  function applyLangAttrs(l) {
    $$('[data-en-ph]').forEach(el => { el.placeholder = l === 'zh' ? el.dataset.zhPh : el.dataset.enPh; });
    $$('[data-en-label]').forEach(el => el.setAttribute('aria-label', l === 'zh' ? el.dataset.zhLabel : el.dataset.enLabel));
    document.title = TITLES[l];
  }
  function setLang(l) {
    root.dataset.lang = l;
    root.lang = l === 'zh' ? 'zh-CN' : 'en';
    store.set('lang', l);
    applyLangAttrs(l);
    langListeners.forEach(fn => fn(l));
    requestAnimationFrame(movePill);
  }
  $('#langBtn').addEventListener('click', () => setLang(lang() === 'en' ? 'zh' : 'en'));
  applyLangAttrs(lang());

  /* ---------- Theme ---------- */
  const themeListeners = [];
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : darkMQ.matches;
  function syncThemeColor() {
    const c = getComputedStyle(root).getPropertyValue('--bg').trim();
    $$('meta[name="theme-color"]').forEach(m => m.setAttribute('content', c));
  }
  $('#themeBtn').addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
    syncThemeColor();
    themeListeners.forEach(fn => fn());
  });
  darkMQ.addEventListener('change', () => { if (!root.dataset.theme) { syncThemeColor(); themeListeners.forEach(fn => fn()); } });

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 2200);
  }

  /* ---------- Nav: scrolled state, progress, active section ---------- */
  const nav = $('#nav');
  const bar = $('#progressBar');
  let ticking = false;
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 8);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const pill = $('.nav-pill');
  let activeSec = 'top';
  function movePill() {
    const a = $(`.nav-links a[data-nav="${activeSec}"]`);
    if (!a || getComputedStyle(pill).display === 'none') { pill.style.opacity = 0; return; }
    pill.style.opacity = 1;
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }
  const sections = $$('[data-sec]');
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      activeSec = en.target.dataset.sec;
      $$('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.nav === activeSec));
      movePill();
      document.dispatchEvent(new CustomEvent('site:section', { detail: activeSec }));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => secIO.observe(s));
  addEventListener('resize', () => requestAnimationFrame(movePill));
  document.fonts && document.fonts.ready.then(movePill);

  // Mobile menu
  const menuBtn = $('#menuBtn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });

  /* ---------- Scroll to a section (used by chips + twin) ---------- */
  function go(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    const head = $('.sec-head', el) || el;
    head.classList.remove('flash');
    setTimeout(() => { void head.offsetWidth; head.classList.add('flash'); }, reduce() ? 0 : 500);
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.dataset.go); }
  });

  /* ---------- Reveal on scroll (with stagger) ---------- */
  $$('[data-stagger]').forEach(p => {
    $$(':scope > .rv', p).forEach((el, i) => el.style.setProperty('--d', `${i * 90}ms`));
  });
  const counters = new WeakSet();
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(runCounter);
      revealIO.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.rv, .tl-item').forEach(el => revealIO.observe(el));

  /* ---------- Count-up numbers ---------- */
  function fmt(el, v) {
    const dec = +(el.dataset.dec || 0);
    const s = v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return (el.dataset.prefix || '') + s + (el.dataset.suffix || '');
  }
  $$('[data-count]').forEach(el => { if (!reduce()) el.textContent = fmt(el, 0); });
  function runCounter(el) {
    if (counters.has(el)) return;
    counters.add(el);
    const target = parseFloat(el.dataset.count);
    if (reduce()) { el.textContent = fmt(el, target); return; }
    const dur = 1400, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(el, target * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Hero: Brownian motion paths ---------- */
  const cv = $('#walk');
  const hero = $('.hero');
  const ctx = cv.getContext('2d');
  const N_PATHS = 6, STEPS = 260;
  let paths = [], W = 0, H = 0, anim = 0;
  const gauss = () => {
    let u = 0, v = 0;
    while (!u) u = Math.random();
    while (!v) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  function genPaths() {
    const sd = 1 / Math.sqrt(STEPS);
    paths = Array.from({ length: N_PATHS }, () => {
      const pts = [0];
      for (let i = 1; i <= STEPS; i++) pts.push(pts[i - 1] + gauss() * sd);
      return pts;
    });
    // Highlight the path that ends furthest from zero — it reads best.
    paths.sort((a, b) => Math.abs(b[STEPS]) - Math.abs(a[STEPS]));
  }
  function sizeCanvas() {
    const r = hero.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(progress) {
    const css = getComputedStyle(root);
    const rose = css.getPropertyValue('--rose').trim();
    const faint = css.getPropertyValue('--ink-3').trim();
    ctx.clearRect(0, 0, W, H);
    // On narrow screens the photo sits on top, so keep the paths behind it, away from the text.
    const narrow = W < 900;
    const base = H * (narrow ? 0.3 : 0.56);
    const amp = H * (narrow ? 0.09 : 0.17);
    const x0 = W * 0.02, x1 = W * 0.98;
    const n = Math.max(1, Math.floor(progress * STEPS));
    const xAt = i => x0 + (x1 - x0) * (i / STEPS);
    const yAt = v => Math.min(H - 12, Math.max(12, base - v * amp));

    // time axis
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = faint;
    ctx.setLineDash([2, 6]);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, base); ctx.lineTo(x1, base); ctx.stroke();
    ctx.restore();

    for (let k = N_PATHS - 1; k >= 0; k--) {
      const p = paths[k], hi = k === 0;
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = hi ? rose : faint;
      ctx.globalAlpha = hi ? 0.85 : 0.22;
      ctx.lineWidth = hi ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(xAt(0), yAt(p[0]));
      for (let i = 1; i <= n; i++) ctx.lineTo(xAt(i), yAt(p[i]));
      ctx.stroke();
      if (hi) {
        const ex = xAt(n), ey = yAt(p[n]);
        ctx.globalAlpha = 0.18; ctx.fillStyle = rose;
        ctx.beginPath(); ctx.arc(ex, ey, 9, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, Math.PI * 2); ctx.fill();
        if (progress >= 1) {
          ctx.font = '500 12px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.globalAlpha = 0.9;
          ctx.fillText('W(t)', ex - 10, ey - 14);
        }
      }
      ctx.restore();
    }
  }
  function animateWalk() {
    cancelAnimationFrame(anim);
    if (reduce()) { draw(1); return; }
    const dur = 2600, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      draw(p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
      if (p < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  genPaths(); sizeCanvas();
  let lastW = 0;
  new ResizeObserver(() => {
    const w = hero.getBoundingClientRect().width;
    const h = hero.getBoundingClientRect().height;
    if (Math.abs(w - lastW) < 1 && Math.abs(h - H) < 1) return;
    lastW = w;
    sizeCanvas(); draw(1);
  }).observe(hero);
  themeListeners.push(() => draw(1));
  $('#resample').addEventListener('click', () => { genPaths(); animateWalk(); });

  /* ---------- First paint ---------- */
  requestAnimationFrame(() => {
    document.body.classList.add('loaded');
    setTimeout(animateWalk, reduce() ? 0 : 350);
  });

  /* ---------- Spotlight + tilt (fine pointers only) ---------- */
  if (fineMQ.matches) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });

    $$('.tilt, .ph').forEach(el => {
      const max = el.classList.contains('ticket') ? 4 : 6;
      el.addEventListener('pointermove', e => {
        if (reduce()) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Project details + filters ---------- */
  $$('.proj-more').forEach(btn => btn.addEventListener('click', () => {
    const card = btn.closest('.proj');
    const open = !card.classList.contains('open');
    card.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    $$('.filters button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    $$('.proj').forEach(card => {
      const show = f === 'all' || card.dataset.cat.split(' ').includes(f);
      clearTimeout(card._t);
      if (show) {
        card.hidden = false;
        card.classList.add('in');
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('out')));
      } else {
        card.classList.add('out');
        card._t = setTimeout(() => { card.hidden = true; }, reduce() ? 0 : 300);
      }
    });
  }));

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  const shots = $$('.ph');
  let lbIdx = 0, lbOpener = null;
  function lbShow(i) {
    lbIdx = (i + shots.length) % shots.length;
    const img = $('img', shots[lbIdx]);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    const cap = $(`.cap .${lang()}`, shots[lbIdx]);
    lbCap.textContent = cap ? cap.textContent : '';
  }
  function lbOpen(i) {
    lbOpener = document.activeElement;
    lbShow(i);
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('on'));
    document.body.style.overflow = 'hidden';
    $('.lb-close', lb).focus();
  }
  function lbClose() {
    lb.classList.remove('on');
    document.body.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, reduce() ? 0 : 300);
    lbOpener && lbOpener.focus();
  }
  shots.forEach((s, i) => $('.ph-btn', s).addEventListener('click', () => lbOpen(i)));
  $('.lb-close', lb).addEventListener('click', lbClose);
  $('.lb-prev', lb).addEventListener('click', () => lbShow(lbIdx - 1));
  $('.lb-next', lb).addEventListener('click', () => lbShow(lbIdx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
    else if (e.key === 'Tab') { // keep focus inside
      const f = $$('.lb-btn', lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = null;
  lb.addEventListener('pointerdown', e => { sx = e.clientX; });
  lb.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
  });
  langListeners.push(() => { if (!lb.hidden) lbShow(lbIdx); });

  /* ---------- Copy email ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const text = b.dataset.copy;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove();
    }
    toast(ok ? (lang() === 'zh' ? '邮箱已复制' : 'Email copied') : text);
  }));

  syncThemeColor();

  /* ---------- Public API for twin.js ---------- */
  window.Site = {
    lang, go, toast, reduce,
    onLang: fn => langListeners.push(fn),
    section: () => activeSec
  };
})();
