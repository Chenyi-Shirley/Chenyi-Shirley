/* =========================================================
   AI twin — runs entirely in the browser.
   Matches a question against js/kb.js and replies with a
   pre-written answer, so it can never invent facts.
   No API key, no network calls (unless KB.endpoint is set).
   ========================================================= */
(() => {
  'use strict';
  const KB = window.TWIN_KB;
  const S = window.Site;
  if (!KB || !S) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');

  const UI = {
    see: ['See {s} →', '查看「{s}」→'],
    tryAsking: ['Try asking', '试试问'],
    related: ['You could also ask', '你还可以问'],
    tooLong: ['That question is a bit long. Could you shorten it?', '问题有点长，可以简短一点吗？']
  };
  const li = () => (S.lang() === 'zh' ? 1 : 0);
  const t = (k, i = li()) => UI[k][i];

  /* ---------------- Matching ---------------- */
  const CJK = /[㐀-鿿豈-﫿]/;
  function prep(s) {
    return ' ' + String(s).toLowerCase().normalize('NFKC')
      .replace(/([㐀-鿿])([a-z0-9])/g, '$1 $2')
      .replace(/([a-z0-9])([㐀-鿿])/g, '$1 $2')
      .replace(/[^\p{L}\p{N}+#\s]+/gu, ' ')
      .replace(/\s+/g, ' ').trim() + ' ';
  }
  function stemWord(w) {
    if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
    if (w.length > 4 && /(ss|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us')) return w.slice(0, -1);
    return w;
  }
  const stemPhrase = s => s.trim().split(' ').map(stemWord).join(' ');
  function within1(a, b) { // edit distance <= 1
    if (a === b) return true;
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return edits + (la - i) + (lb - j) <= 1;
  }

  const byId = {};
  KB.entries.forEach(e => {
    byId[e.id] = e;
    e._keys = [...e.en, ...e.zh].map(k => {
      const raw = prep(k).trim();
      return { raw, stem: stemPhrase(raw), cjk: CJK.test(k), words: raw.split(' ').length, len: raw.replace(/\s/g, '').length };
    });
  });

  function analyse(q) {
    const s = prep(q);
    const tokens = s.trim().split(' ').filter(Boolean);
    const stems = tokens.map(stemWord);
    return { s, st: ' ' + stems.join(' ') + ' ', stems };
  }
  function score(entry, q) {
    let sc = 0;
    for (const k of entry._keys) {
      if (!k.raw) continue;
      if (k.cjk) {
        if (q.s.includes(k.raw)) sc += k.len >= 3 ? 2 + (k.len - 2) * 0.8 : k.len === 2 ? 2 : 1;
      } else if (q.st.includes(' ' + k.stem + ' ')) {
        sc += k.words > 1 ? 2 + 1.5 * (k.words - 1) : k.raw.length >= 3 ? 2 : 1.2;
      } else if (k.words === 1 && k.raw.length >= 5 && q.stems.some(w => w.length >= 4 && within1(w, k.stem))) {
        sc += 1; // tolerate one typo in longer words
      }
    }
    return sc * (entry.w || 1);
  }
  const GENERIC = new Set(['intro', 'projects', 'experience', 'hobbies', 'greet', 'thanks']);
  const wantsZh = q => CJK.test(q) || (S.lang() === 'zh' && !/[a-z]{3,}/i.test(q));

  function answer(q, forcedId) {
    const zh = wantsZh(q);
    const i = zh ? 1 : 0;
    if (forcedId && byId[forcedId]) {
      const e = byId[forcedId];
      return { text: e.a[i], go: e.go, rel: e.rel || [], zh, id: e.id };
    }
    const a = analyse(q);
    const ranked = KB.entries.map(e => ({ e, s: score(e, a) })).filter(r => r.s >= 1).sort((x, y) => y.s - x.s);
    if (!ranked.length) return { text: KB.unknown[i], go: null, rel: KB.starters.slice(0, 3), zh, id: null };
    // Prefer a specific topic over a broad overview when both match
    // ("tell me about her leadership" → leadership, not the intro).
    if (GENERIC.has(ranked[0].e.id)) {
      const k = ranked.findIndex(r => !GENERIC.has(r.e.id) && r.s >= 1.8 && r.s >= ranked[0].s * 0.6);
      if (k > 0) ranked.unshift(ranked.splice(k, 1)[0]);
    }
    const top = ranked[0].e;
    const parts = [top];
    const multi = /\band\b|&|和|以及|还有|跟|，|,/.test(q);
    const second = ranked[1];
    if (multi && second && second.s >= ranked[0].s * 0.6 && !['greet', 'thanks'].includes(second.e.id) && !['greet', 'thanks'].includes(top.id)) parts.push(second.e);
    const rel = [...new Set(parts.flatMap(p => p.rel || []))].filter(id => !parts.some(p => p.id === id)).slice(0, 3);
    return { text: parts.map(p => p.a[i]).join('\n\n'), go: top.go, rel, zh, id: top.id };
  }

  /* ---------------- DOM ---------------- */
  const twin = $('#twin'), log = $('#twinLog'), form = $('#twinForm'), input = $('#twinIn');
  const fab = $('#twinFab'), scrim = $('#scrim'), hint = $('#twinHint'), hintQ = $('#hintQ');
  let opener = null, isOpen = false, typing = null, seq = 0;

  function renderText(el, raw) {
    el.textContent = '';
    let ul = null;
    raw.split('\n').forEach(line => {
      const s = line.trim();
      if (!s) { ul = null; return; }
      if (/^[-•]\s+/.test(s)) {
        if (!ul) { ul = document.createElement('ul'); el.appendChild(ul); }
        const item = document.createElement('li');
        linkify(item, s.replace(/^[-•]\s+/, ''));
        ul.appendChild(item);
      } else {
        ul = null;
        const p = document.createElement('p');
        linkify(p, s);
        el.appendChild(p);
      }
    });
  }
  // Turn the email address into a mailto link; everything else stays plain text.
  function linkify(el, text) {
    const parts = text.split(KB.email);
    parts.forEach((part, i) => {
      el.appendChild(document.createTextNode(part));
      if (i < parts.length - 1) {
        const a = document.createElement('a');
        a.href = 'mailto:' + KB.email; a.textContent = KB.email;
        el.appendChild(a);
      }
    });
  }
  const scrollLog = () => { log.scrollTop = log.scrollHeight; };

  function addUser(text) {
    const d = document.createElement('div');
    d.className = 'msg user';
    d.textContent = text;
    log.appendChild(d);
    scrollLog();
  }
  function chip(id, i) {
    const q = KB.questions[id];
    if (!q) return null;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ask-chip';
    b.textContent = q[i];
    b.addEventListener('click', () => ask(q[i], id));
    return b;
  }
  function addActions(go, rel, i, label) {
    const acts = document.createElement('div');
    acts.className = 'acts';
    if (go && KB.sections[go]) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'go-btn';
      b.textContent = UI.see[i].replace('{s}', KB.sections[go][i]);
      b.addEventListener('click', () => {
        if (innerWidth < 1100) close(false);
        S.go(go);
      });
      acts.appendChild(b);
    }
    if (rel && rel.length) {
      const l = document.createElement('span');
      l.className = 'acts-label'; l.textContent = label || UI.related[i];
      acts.appendChild(l);
      rel.forEach(id => { const c = chip(id, i); c && acts.appendChild(c); });
    }
    if (acts.children.length) log.appendChild(acts);
    scrollLog();
  }

  // Typing effect. Asking again mid-answer completes the current one instantly.
  function typeOut(el, full, zh) {
    return new Promise(res => {
      const job = { el, full, res, t: 0 };
      typing = job;
      if (S.reduce()) { finishTyping(); return; }
      let n = 0;
      const stepN = zh ? 3 : 7;
      const tick = () => {
        n = Math.min(full.length, n + stepN);
        renderText(el, full.slice(0, n));
        scrollLog();
        if (n < full.length) job.t = setTimeout(tick, 16); else finishTyping();
      };
      job.t = setTimeout(tick, 380);
    });
  }
  function finishTyping() {
    const job = typing;
    if (!job) return;
    typing = null;
    clearTimeout(job.t);
    renderText(job.el, job.full);
    scrollLog();
    job.res();
  }

  /* Optional: live LLM via a serverless proxy (KB.endpoint). Falls back to KB. */
  async function live(q, zh) {
    if (!KB.endpoint) return null;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(KB.endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, lang: zh ? 'zh' : 'en' }), signal: ctl.signal
      });
      if (!r.ok) return null;
      const j = await r.json();
      return typeof j.answer === 'string' && j.answer.trim() ? j.answer.trim() : null;
    } catch (e) { return null; } finally { clearTimeout(timer); }
  }

  async function ask(q, id) {
    q = String(q || '').trim();
    if (!q) return;
    open();
    const mySeq = ++seq;   // bump first so an earlier, still-typing answer won't append its chips after this question
    finishTyping();
    addUser(q);
    const bubble = document.createElement('div');
    bubble.className = 'msg twin-msg';
    bubble.innerHTML = '<span class="typing" aria-label="typing"><i></i><i></i><i></i></span>';
    log.appendChild(bubble);
    scrollLog();

    let r = q.length > 300 ? { text: t('tooLong'), rel: [], go: null, zh: wantsZh(q) } : answer(q, id);
    if (!id && r.id === null) {
      const txt = await live(q, r.zh);
      if (txt) r = { ...r, text: txt };
    }
    const i = r.zh ? 1 : 0;
    if (mySeq !== seq) { renderText(bubble, r.text); return; }
    await typeOut(bubble, r.text, r.zh);
    if (mySeq === seq) addActions(r.go, r.rel, i);
  }

  function welcome() {
    log.textContent = '';
    const i = li();
    const d = document.createElement('div');
    d.className = 'msg twin-msg';
    renderText(d, KB.welcome[i]);
    log.appendChild(d);
    const sec = S.section();
    const fromSec = (KB.hints[sec] || []).slice(0, 2);
    const ids = [...new Set([...fromSec, ...KB.starters])].slice(0, 4);
    addActions(null, ids, i, UI.tryAsking[i]);
  }

  /* ---------------- Open / close ---------------- */
  function open() {
    if (isOpen) return;
    isOpen = true;
    opener = document.activeElement;
    if (!log.children.length) welcome();
    twin.inert = false;
    twin.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    requestAnimationFrame(() => { twin.classList.add('on'); scrim.classList.add('on'); });
    fab.classList.add('hide');
    fab.setAttribute('aria-expanded', 'true');
    hideHint();
    if (innerWidth <= 600) document.body.style.overflow = 'hidden';
    setTimeout(() => (fineMQ.matches ? input : twin).focus({ preventScroll: true }), S.reduce() ? 0 : 320);
  }
  function close(restoreFocus = true) {
    if (!isOpen) return;
    isOpen = false;
    twin.classList.remove('on'); scrim.classList.remove('on');
    twin.setAttribute('aria-hidden', 'true');
    twin.inert = true;
    fab.classList.remove('hide');
    fab.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { if (!isOpen) scrim.hidden = true; }, S.reduce() ? 0 : 400);
    if (restoreFocus && opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }

  fab.addEventListener('click', open);
  scrim.addEventListener('click', () => close());
  $('#twinClose').addEventListener('click', () => close());
  $('#twinReset').addEventListener('click', () => { finishTyping(); seq++; welcome(); input.focus(); });
  $$('[data-open-twin]').forEach(b => b.addEventListener('click', open));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value;
    input.value = ''; autoGrow();
    ask(q);
  });
  function autoGrow() { input.style.height = 'auto'; input.style.height = Math.min(120, input.scrollHeight) + 'px'; }
  input.addEventListener('input', autoGrow);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });

  // Inline form in the "AI twin" section
  const inlineForm = $('#askInline'), inlineIn = $('#askInlineIn');
  inlineForm.addEventListener('submit', e => {
    e.preventDefault();
    const q = inlineIn.value.trim();
    if (!q) { inlineIn.focus(); return; }
    inlineIn.value = '';
    ask(q);
  });

  // Every [data-ask] chip on the page asks its question (answer fixed by id).
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-ask]');
    if (!c) return;
    const id = c.dataset.ask;
    const q = KB.questions[id] ? KB.questions[id][li()] : c.textContent.trim();
    ask(q, id);
  });

  // Keyboard: "/" or Cmd/Ctrl+K opens, Esc closes, Tab stays inside.
  addEventListener('keydown', e => {
    const typingInField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typingInField)) {
      e.preventDefault(); isOpen ? input.focus() : open(); return;
    }
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const f = $$('button, textarea, a[href]', twin).filter(el => !el.disabled && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === twin)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------- Proactive hint bubble ---------------- */
  let hintDismissed = false;
  try { hintDismissed = sessionStorage.getItem('twinHintOff') === '1'; } catch (e) { /* ignore */ }
  let hintSec = 'top', hintIdx = 0, hintTimer = 0, hintAutoHide = 0, hintReady = false, hintId = null;

  function setHintText(id) {
    hintId = id;
    hintQ.textContent = KB.questions[id][li()];
  }
  function showHint() {
    if (hintDismissed || isOpen || !hintReady) return;
    const ids = KB.hints[hintSec] || [];
    if (!ids.length) { hideHint(); return; }
    const id = ids[hintIdx % ids.length];
    if (hint.hidden || hint.classList.contains('out')) {
      setHintText(id);
      hint.hidden = false;
      hint.classList.add('out');
      requestAnimationFrame(() => requestAnimationFrame(() => hint.classList.remove('out')));
    } else if (id !== hintId) {
      hintQ.classList.add('swap');
      setTimeout(() => { setHintText(id); hintQ.classList.remove('swap'); }, S.reduce() ? 0 : 260);
    }
    clearInterval(hintTimer);
    clearTimeout(hintAutoHide);
    if (innerWidth <= 600) {
      // Small screens: show briefly, then get out of the way until the next section.
      hintAutoHide = setTimeout(hideHint, 7000);
    } else if (ids.length > 1 && !S.reduce()) {
      hintTimer = setInterval(() => { hintIdx++; showHint(); }, 9000);
    }
  }
  function hideHint() {
    clearInterval(hintTimer);
    clearTimeout(hintAutoHide);
    if (hint.hidden) return;
    hint.classList.add('out');
    setTimeout(() => { if (hint.classList.contains('out')) hint.hidden = true; }, 400);
  }
  document.addEventListener('site:section', e => {
    if (e.detail === hintSec) return;
    hintSec = e.detail; hintIdx = 0;
    showHint();
  });
  hintQ.addEventListener('click', () => { if (hintId) ask(KB.questions[hintId][li()], hintId); });
  $('#hintX').addEventListener('click', () => {
    hintDismissed = true;
    try { sessionStorage.setItem('twinHintOff', '1'); } catch (e) { /* ignore */ }
    hideHint();
  });
  setTimeout(() => { hintReady = true; hintSec = S.section(); showHint(); }, 2600);

  // When closing the drawer, bring the hint back for the current section.
  const mo = new MutationObserver(() => { if (!isOpen) setTimeout(showHint, 600); });
  mo.observe(fab, { attributes: true, attributeFilter: ['aria-expanded'] });

  S.onLang(() => {
    if (hintId) setHintText(hintId);
    if (log.children.length && !log.querySelector('.msg.user')) welcome();
  });

  // Expose for debugging / tests
  window.Twin = { open, close, ask, answer };
})();
