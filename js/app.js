/* THE SCREENS */
(function () {
  const LC = window.LC, E = LC.engine, S = LC.store, C = LC.config, t = LC.t;
  const app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const h = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  LC.lang = S.get('lang', C.startLanguage || 'ml');

  const GLYPH = { ml: 'അ', en: 'A', hi: 'अ', ma: '12', th: '?' };
  const PICS = { cat: 'cat', dog: 'dog', pen: 'pen', sun: 'sun', book: 'book', ball: 'ball', apple: 'apple', egg: 'egg', school: 'school', house: 'house', tree: 'tree', flower: 'flower', elephant: 'elephant', boat: 'boat', plant: 'plant', fish: 'fish', umbrella: 'umbrella', water: 'glass of water', mango: 'mango', banana: 'banana', bus: 'bus', cow: 'cow', chair: 'chair', egret: 'white bird', 's-read': 'girl reading a book', 's-ball': 'boy kicking a ball', 's-sleep': 'boy sleeping', 's-drink': 'girl drinking water', 's-mat': 'cat sleeping on a mat', 's-rain': 'boy with an umbrella', 'm-ele': 'elephant holding a flower' };
  /* Each class group sees its own helpers and mascots: younger cartoon children for class 1-3,
     school-age children for 4-7, teenagers for 8-10 (see config.js bands). */
  let LOOK = 'little';
  const SWAP = {
    middle: { 'f-girl': 'p-girl', 'f-boy': 'p-boy', 'm-listen': 'p-listen', 'm-jump': 'p-jump', 'm-thumb': 'p-thumb', 'm-ele': 'p-wave', 'm-dunno': 'p-dunno' },
    senior: { 'f-girl': 't-girl', 'f-boy': 't-boy', 'm-listen': 't-listen', 'm-jump': 't-jump', 'm-thumb': 't-thumb', 'm-ele': 't-wave', 'm-dunno': 't-dunno' }
  };
  // the about-me cards too: a-read-happy becomes p-read-happy (class 4-7) or t-read-happy (class 8-10)
  ['read-happy', 'read-ok', 'read-hard', 'math-happy', 'math-ok', 'math-hard', 'explain', 'pictures', 'practice', 'friends', 'parent', 'sibling', 'tuition', 'alone', 'sports', 'animals', 'stories', 'making', 'music', 'start', 'end', 'self', 'with']
    .forEach(k => { SWAP.middle['a-' + k] = 'p-' + k; SWAP.senior['a-' + k] = 't-' + k; });
  const pic = (n, cls, alt) => `<img class="${cls || ''}" src="assets/img/${(SWAP[LOOK] || {})[n] || n}.webp" alt="${h(alt === undefined ? PICS[n] || '' : alt)}" decoding="async" draggable="false">`;
  const I = {
    sound: '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a9 9 0 0 1 0 12"/>', pause: '<path d="M8 5v14M16 5v14"/>', back: '<path d="M15 5l-7 7 7 7"/>', go: '<path d="M9 5l7 7-7 7"/>',
    yes: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>', half: '<path d="M5 12h14"/>', share: '<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>', print: '<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>', del: '<path d="M9 6h11v12H9l-6-6z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>'
  };
  const icon = (n, c) => `<svg class="i ${c || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const COL = { r: '#E0263C', b: '#1B74D4', y: '#FFC21A', g: '#2E9B46' }, SHAPE = { c: 'circle', s: 'square', t: 'triangle', d: 'diamond' }, CN = { r: 'red', b: 'blue', y: 'yellow', g: 'green' };
  const shape = c => c === '?' ? '<span class="shape ask">?</span>' : `<svg class="shape" viewBox="0 0 40 40" role="img" aria-label="${CN[c[1]]} ${SHAPE[c[0]]}"><g fill="${COL[c[1]]}" stroke="#0B1550" stroke-width="2.5" stroke-linejoin="round">${{ c: '<circle cx="20" cy="20" r="15"/>', s: '<rect x="6" y="6" width="28" height="28" rx="2"/>', t: '<path d="M20 5l16 29H4z"/>', d: '<path d="M20 3l15 17-15 17L5 20z"/>' }[c[0]]}</g></svg>`;
  const FACE = { happy: 'M12 23q8 9 16 0', ok: 'M13 26h14', hard: 'M12 28q8-8 16 0' };
  const face = k => `<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#FFC928" stroke="#0B1550" stroke-width="2.5"/><circle cx="14" cy="16" r="2.2" fill="#0B1550"/><circle cx="26" cy="16" r="2.2" fill="#0B1550"/><path d="${FACE[k]}" fill="none" stroke="#0B1550" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  const pin = (s, c) => `<span class="pin ${c || ''}" style="--c:${LC.subjects[s].color}" lang="${s === 'ml' || s === 'hi' ? s : 'en'}" aria-hidden="true">${GLYPH[s]}</span>`;
  const sname = (s, l) => LC.subjects[s][l || LC.lang];
  const HELPER = { ma: 'f-boy', th: 'f-boy' };
  const helper = sub => `<button class="helper" data-act="say" aria-label="${t('readQ')}">${pic(HELPER[sub] || 'f-girl', '', '')}${icon('sound')}</button>`;
  const qlang = s => (s === 'ma' || s === 'th' ? LC.lang : s);
  const date = ms => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  /* One line that shows a teacher what actually happened on a wrong answer */
  LC.example = (q, ans) => {
    const A = Array.isArray(ans) ? ans.join(q.order ? ' ' : '') : q.pics ? PICS[ans] : ans;
    if (q.cells || q.memory) return '';
    if (q.p === 'solve') return `${q.text} = ${A} (should be ${q.ans})`;
    if (q.p === 'findX') return `${q.text}: wrote x = ${A} (should be ${q.ans})`;
    if (q.p === 'correctSentence' || q.p === 'rightSpelling') return `chose “${A}” (correct: “${q.correct}”)`;
    if (q.p === 'hearNumber') return `heard ${q.ans}, wrote ${A}`;
    if (q.p === 'justAfter') return `after ${q.text}, wrote ${A}`;
    if (q.p === 'wordProblem') return `${q.q.en} Wrote ${A} (should be ${q.ans})`;
    if (q.p === 'placeValue') return `${q.q.en} Chose ${A}`;
    if (q.p === 'biggest') return `biggest of ${q.o.map(o => o[0]).join(', ')}: chose ${A}`;
    if (q.p === 'storyAnswer' || q.p === 'readAnswer') return `${q.q} Chose “${A}”`;
    if (q.order) return `made “${A}” (should be “${q.order.join(' ')}”)`;
    if (q.build) return `made “${A}” for “${q.build.join('')}”`;
    if (q.p === 'fillGap') return `${q.text.replace('____', '[' + A + ']')}`;
    if (q.text) return `“${q.text.replace(/\s+/g, ' ')}”: chose “${A}” (should be “${q.pics ? PICS[q.correct] : q.correct}”)`;
    if (q.img) return `picture of ${PICS[q.img]}: chose “${A}” (should be “${q.correct}”)`;
    return `heard “${q.say}”, chose “${A}”`;
  };

  /* --------------------------------------------------------------- shared */
  const HOUSE = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5L12 4l8.5 7.5M6 10v9.5h12V10"/></svg>';
  const brand = at => C.agencyName ? `<a class="brand" href="#/">${h(C.agencyName)}</a>` : at === 'home' ? '<span></span>' : `<a class="ico" href="#/" aria-label="${t('home')}">${HOUSE}</a>`;
  const langs = () => `<div class="langs" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${LC.lang === 'en'}">English</button><button data-lang="ml" lang="ml" aria-pressed="${LC.lang === 'ml'}">മലയാളം</button></div>`;
  const top = (extra, at) => `<header class="top">${brand(at)}<nav>${extra || ''}${langs()}</nav></header>`;
  const setView = (html, cls) => { LC.sound.stop(); LOOK = (/\bband-(\w+)/.exec(cls || '') || [])[1] || 'little'; document.body.className = cls || ''; document.documentElement.lang = LC.lang; app.innerHTML = html; window.scrollTo(0, 0); };
  const toast = (m, ms) => { let x = $('#toast'); if (!x) { x = document.createElement('div'); x.id = 'toast'; x.setAttribute('role', 'status'); document.body.append(x); } x.textContent = m; x.classList.add('on'); clearTimeout(x.t); x.t = setTimeout(() => x.classList.remove('on'), ms || 3200); };
  const dialog = (title, text, buttons) => { const x = document.createElement('dialog'); x.className = 'dlg'; x.innerHTML = `<h2>${title}</h2><p>${text}</p><div class="row">${buttons}</div>`; x.addEventListener('close', () => x.remove()); document.body.append(x); x.showModal(); };
  const download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const CUR = () => S.get('current', null), saveCur = c => S.set('current', c);

  /* ----------------------------------------------------------------- HOME */
  function home() {
    const cur = CUR();
    setView(`<section class="hero">
      ${top(`<a class="txt" href="#/staff">${t('staff')}</a>`, 'home')}
      <div class="hero-in"><h1>${t('heroTitle')}</h1>
        <div class="row">${cur ? `<a class="btn" href="#/test">${t('resume')}: ${h(cur.a.name)}</a><a class="btn plain" href="#/new">${t('another')}</a>` : `<a class="btn big" href="#/new">${t('start')}</a>`}</div></div>
      <picture><source media="(min-aspect-ratio: 1/1)" srcset="assets/img/hero-wide.webp" width="1440" height="960"><img class="hero-pic" src="assets/img/hero-tall.webp" width="1000" height="1500" alt="" fetchpriority="high"></picture>
    </section>`, 'home');
  }

  /* ---------------------------------------------------------------- SETUP */
  let form = null;
  function setup() {
    form = form || { name: '', cls: 0, code: '', when: 'start', subs: null, teacher: false };
    const L = LC.lang, subs = form.subs || []; // nothing ticked until the teacher chooses
    const clsChips = `<fieldset class="cls-pick"><legend>${t(form.cls ? 'cls' : 'clsFirst')}</legend><div class="chips ten">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<label><input type="radio" name="cls" value="${n}" ${form.cls === n ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div><em class="err" id="e-cls" hidden>${t('clsErr')}</em></fieldset>`;
    // first only the class: everything after it is drawn in that class group's look
    if (!form.cls) {
      setView(`${top()}<main class="wrap narrow"><form id="setup" class="first" novalidate><h1>${t('clsFirstTitle')}</h1>${clsChips}</form></main>`, 'setup');
      $('#setup').addEventListener('change', e => { if (e.target.name === 'cls') { form.cls = +e.target.value; setup(); } });
      return;
    }
    LOOK = E.band(form.cls); // before drawing, so the pictures match the class group
    setView(`${top()}
    <main class="wrap narrow"><form id="setup" novalidate>
      <h1>${t('setupTitle')}</h1>
      ${clsChips}
      <label class="field" for="f-name"><span>${t('name')}</span><input id="f-name" name="name" autocomplete="off" autocapitalize="words" maxlength="60" value="${h(form.name)}"><em class="err" id="e-name" hidden>${t('nameErr')}</em></label>
      <fieldset><legend>${t('when')}</legend><div class="chips half picked">${['start', 'end'].map(w => `<label><input type="radio" name="when" value="${w}" ${form.when === w ? 'checked' : ''}><span>${pic(w === 'start' ? 'a-start' : 'a-end', '', '')}${t(w === 'start' ? 'whenStart' : 'whenEnd')}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>${t('which')}</legend><div class="chips subs">${LC.order.map(s => `<label><input type="checkbox" name="subs" value="${s}" ${subs.includes(s) ? 'checked' : ''}><span>${pin(s)}${sname(s)}</span></label>`).join('')}</div><em class="err" id="e-subs" hidden>${t('whichErr')}</em></fieldset>
      <fieldset><legend>${t('who')}</legend><div class="chips half picked">${[0, 1].map(v => `<label><input type="radio" name="teacher" value="${v}" ${+form.teacher === v ? 'checked' : ''}><span>${pic(v ? 'a-with' : 'a-self', '', '')}${t(v ? 'whoYes' : 'whoNo')}</span></label>`).join('')}</div></fieldset>
      <label class="field" for="f-code"><span>${t('code')}</span><input id="f-code" name="code" autocomplete="off" maxlength="30" value="${h(form.code)}"><small>${t('codeHint')}</small></label>
      <button class="btn wide">${t('go')}</button>
    </form></main>`, 'setup band-' + E.band(form.cls));
    const f = $('#setup'), read = () => { const d = new FormData(f); Object.assign(form, { name: String(d.get('name') || '').trim(), cls: +d.get('cls') || 0, code: String(d.get('code') || '').trim(), when: d.get('when'), teacher: d.get('teacher') === '1' }); };
    f.addEventListener('change', e => {
      read();
      if (e.target.name === 'subs') form.subs = $$('[name=subs]:checked').map(x => x.value);
      if (e.target.name === 'cls') { const y = window.scrollY; setup(); window.scrollTo(0, y); $(`[name=cls][value="${form.cls}"]`).focus(); } // redraw in the new class group's look
    });
    // clear a warning while typing or choosing, not when leaving a box: that would move the button away from the finger
    f.addEventListener('input', () => { read(); $$('.err').forEach(x => { x.hidden = true; }); });
    f.addEventListener('submit', e => {
      e.preventDefault(); read();
      const picked = $$('[name=subs]:checked').map(x => x.value), bad = !form.name ? 'name' : !form.cls ? 'cls' : !picked.length ? 'subs' : '';
      if (bad) { const x = $('#e-' + bad); x.hidden = false; x.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (bad === 'name') $('#f-name').focus(); return; }
      const now = Date.now(), a = { id: now.toString(36) + Math.random().toString(36).slice(2, 7), name: form.name, cls: form.cls, code: form.code, when: form.when, teacher: form.teacher, lang: LC.lang, subs: picked, started: now, about: {}, stages: {}, oral: {}, from: {} };
      picked.concat('th').forEach(s => { a.from[s] = E.startStep(s, a.cls); });
      a.version = (E.hash((a.code || a.name).toLowerCase()) + S.history(Object.assign({ done: Infinity }, a)).length) % 3;
      saveCur({ a, phase: 'about', i: 0, si: 0 }); form = null; location.hash = '#/test';
    });
  }

  /* ----------------------------------------------------------------- TEST */
  let Q = null; // the question on screen: {q, ans, at, first}
  const seq = a => a.subs.concat('th');
  const say = (q, sub, withPrompt) => {
    const parts = [];
    if (withPrompt) parts.push([LC.lang, LC.prompts[q.p][LC.lang]]);
    if (q.say) parts.push(typeof q.say === 'string' ? [qlang(sub) === 'ml' && sub === 'ma' ? 'ml' : sub === 'ma' ? 'en' : sub, q.say] : [LC.lang, q.say[LC.lang]]);
    if (q.q && typeof q.q === 'object') parts.push([LC.lang, q.q[LC.lang]]);
    return parts;
  };

  function shell(sub, pct) {
    const c = CUR();
    if (!$('#river')) {
      setView(`<div id="river"><button class="ico" data-act="pause" aria-label="${t('pause')}">${icon('pause')}</button><div class="lane" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><i class="boat">${pic('boat', '', '')}</i></div><span id="where"></span></div><main id="qa"></main>`, 'test band-' + E.band(c.a.cls));
    }
    $('#where').innerHTML = sub ? pin(sub) : '';
    $('.boat').style.setProperty('--p', Math.max(0, Math.min(1, pct))); $('.lane').style.setProperty('--p', Math.max(0, Math.min(1, pct)));
    $('.lane').setAttribute('aria-valuenow', Math.round(pct * 100));
    return c;
  }

  function test() {
    const c = CUR(); if (!c) { location.hash = '#/new'; return; }
    if (c.phase === 'about') return aboutScreen(c);
    const sub = seq(c.a)[c.si];
    if (!sub) return finish(c);
    if (c.phase === 'stop') return stopScreen(c, sub);
    if (c.phase === 'aloud') return aloudScreen(c, sub);
    return question(c, sub);
  }

  function aboutScreen(c) {
    const item = LC.about[c.i], L = LC.lang, k = L === 'ml' ? 2 : 1;
    shell(null, c.i / LC.about.length);
    $('#qa').innerHTML = `<section class="ask cards"><div class="ask-top">${helper()}<h1 class="q">${item.q[L]}</h1></div>
      <div class="cardset n${item.o.length}">${item.o.map(o => `<button class="card" data-about="${o[0]}">${pic(o[3], '', '')}<span>${o[k]}</span></button>`).join('')}</div></section>
      ${c.i ? `<div class="foot-bar"><button class="skip" data-act="about-back">${icon('back')}${L === 'ml' ? 'പിന്നോട്ട്' : 'Back'}</button></div>` : ''}`;
    $('#qa').scrollTop = 0; window.scrollTo(0, 0);
    // the question is read aloud, then each card lights up as its words are spoken
    const lead = c.i === 0 ? [[L, t('aboutIntro')], [L, item.q[L]]] : [[L, item.q[L]]], cards = $$('.card');
    Q = { parts: lead.concat(item.o.map(o => [L, o[k]])), on: i => cards.forEach((x, n) => x.classList.toggle('said', n === i - lead.length)) };
    LC.sound.play(Q.parts, Q.on).then(() => cards.forEach(x => x.classList.remove('said')));
  }

  function stopScreen(c, sub) {
    const first = c.si === 0, L = LC.lang, paper = sub === 'ma' ? (L === 'ml' ? 'പേപ്പറും പെൻസിലും എടുത്തോളൂ.' : 'Take paper and a pencil.') : '';
    shell(sub, 0);
    $('#qa').innerHTML = `<section class="stop">${pic(first ? 'm-listen' : ['m-jump', 'm-thumb', 'm-ele', 'm-jump', 'm-thumb'][c.si % 5], 'mascot', '')}<div>${first ? '' : `<p class="nice">${t('niceWork')}</p>`}${pin(sub, 'huge')}<h1>${sname(sub)}</h1><p>${sub === 'th' ? (L === 'ml' ? 'ഇനി കുറച്ച് കളികൾ!' : 'Now some puzzles!') : t('stopText')} ${paper}</p><button class="btn" data-act="ready">${t('ready')}</button></div></section>`;
    LC.sound.play((first ? [] : [[L, t('niceWork')]]).concat(sub === 'th' ? [] : first ? [[L, t('stopText')]] : []));
  }

  const asked = (c, sub) => { const st = c.a.stages[sub] || []; return st.reduce((n, s) => n + s.length, 0); };
  const fromOf = (c, sub) => (c.a.from = c.a.from || {})[sub] || 0;
  const stepNow = (c, sub) => {
    const st = (c.a.stages[sub] = c.a.stages[sub] || []), from = fromOf(c, sub), step = E.where(sub, st, from);
    if (step >= 0 && step < from) { st.unshift([]); c.a.from[sub] = step; } // too hard: go one step down
    return step;
  };

  function question(c, sub) {
    const step = stepNow(c, sub), items = E.stepItems(sub, step, c.a.version, c.a.id), i = ((c.a.stages[sub] || [])[step - fromOf(c, sub)] || []).length, q = items[i], L = LC.lang, ql = qlang(sub);
    shell(sub, asked(c, sub) / (sub === 'th' ? 8 : 20));
    const prompt = LC.prompts[q.p][L], hear = /^hear/.test(q.p);
    Q = { q, sub, step, ans: undefined, at: performance.now(), first: 0, parts: say(q, sub, true) };
    const fresh = c.lastP !== q.p; c.lastP = q.p; saveCur(c);

    let stage = '';
    if (q.story) stage += `<article class="story" lang="${sub}"><h2>${h(q.story.title)}</h2>${pic(q.story.img, '', '')}${q.story.text.map(p => `<p>${h(p)}</p>`).join('')}</article>`;
    else if (q.memory) stage += `<div class="memo" id="memo">${q.memory.map(m => pic(m)).join('')}</div>`;
    else if (hear) stage += `<button class="bighear" data-act="say" aria-label="${t('listen')}">${icon('sound')}<span>${t('listen')}</span></button>`;
    else if (q.shapes) stage += `<div class="shapes">${q.shapes.map(shape).join('')}</div>`;
    else {
      if (q.img) stage += pic(q.img, 'stim');
      if (q.q && typeof q.q === 'object' && q.p === 'wordProblem') stage += `<p class="problem">${h(q.q[L])}</p>`;
      else if (q.text && q.p === 'readAnswer') stage += `<p class="passage" lang="${ql}">${h(q.text)}</p>`;
      else if (q.text) stage += `<p class="bigtext ${q.text.length > 14 ? 'sentence' : ''}" lang="${ql}">${h(q.text).replace(/\[(\d)\]/, '<u>$1</u>').replace(/____/g, '<span class="gap"></span>')}${q.p === 'solve' ? ' =' : ''}</p>`;
    }
    const ask = q.q && (typeof q.q === 'string' || q.p === 'placeValue') ? `<p class="subq" lang="${typeof q.q === 'string' ? sub : L}">${h(typeof q.q === 'string' ? q.q : q.q[L])}${typeof q.q === 'string' ? `<button class="say small" data-act="sayq" aria-label="${t('readQ')}">${icon('sound')}</button>` : ''}</p>` : '';

    $('#qa').innerHTML = `<section class="ask ${q.story ? 'has-story' : ''}" data-kind="${q.p}">
      <div class="ask-top">${helper(sub)}<h1 class="q">${prompt}</h1></div>
      <div class="stage">${stage}</div><div class="answer" id="answer">${ask}${answerBox(q, ql)}</div></section>
      <div class="foot-bar"><button class="skip" data-act="skip">${pic('m-dunno', '', '')}${t('dontKnow')}</button><button class="btn" id="next" data-act="next" disabled>${t('next')}${icon('go')}</button></div>`;
    $('#qa').scrollTop = 0; window.scrollTo(0, 0);

    if (q.memory) runMemory(q);
    else { const p = say(q, sub, fresh); if (p.length) LC.sound.play(p); }
    // fetch the next recordings early so there is no wait
    const ahead = items[i + 1] || E.stepItems(sub, Math.min(step + 1, LC.bank[sub].steps.length - 1), c.a.version, c.a.id)[0];
    LC.sound.preload(say(ahead, sub, true));
  }

  function answerBox(q, ql) {
    if (q.o) {
      const len = Math.max(...q.opts.map(o => [...o].length)), size = q.pics || q.shapeOpts ? 'pics' : len <= 3 ? 'big' : len <= 11 ? 'mid' : 'long';
      return `<div class="opts ${size}" role="radiogroup">${q.opts.map((o, i) => `<button class="opt" role="radio" aria-checked="false" data-opt="${i}" lang="${ql}">${q.pics ? pic(o) : q.shapeOpts ? shape(o) : h(o)}</button>`).join('')}</div>`;
    }
    if (q.cells) return `<div class="cells c${q.of}">${q.cells.map((x, i) => `<button class="cell" aria-pressed="false" data-cell="${i}">${q.find ? pic(x) : shape(x)}</button>`).join('')}</div>`;
    if (q.build || q.order || q.memory) return `<div class="slots ${q.order ? 'words' : q.memory ? 'mem' : ''}" id="slots" lang="${ql}" aria-live="polite"></div><div class="tiles ${q.order ? 'words' : q.memory ? 'mem' : ''}" id="tiles" lang="${ql}">${q.tiles.map((x, i) => `<button class="tile" data-tile="${i}">${q.memory ? pic(x) : h(x)}</button>`).join('')}</div>`;
    return `<output class="numbox" id="numbox" aria-live="polite">&nbsp;</output><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-num="${n}">${n}</button>`).join('')}<button class="soft" data-num="clear">${t('clear')}</button><button data-num="0">0</button><button class="soft" data-num="back" aria-label="${LC.lang === 'ml' ? 'ഒരക്കം മായ്ക്കൂ' : 'Delete one digit'}">${icon('del')}</button></div>`;
  }

  function runMemory(q) {
    const box = $('#answer'), me = Q; box.hidden = true; $('.foot-bar').classList.add('off');
    LC.sound.play([[LC.lang, LC.prompts.memory[LC.lang]]]);
    setTimeout(() => {
      if (Q !== me || !$('#memo')) return;
      $('#memo').remove(); box.hidden = false; $('.foot-bar').classList.remove('off'); $('.q').textContent = LC.prompts.memoryTap[LC.lang];
      Q.parts = [[LC.lang, LC.prompts.memoryTap[LC.lang]]]; Q.at = performance.now(); drawSlots(); LC.sound.play(Q.parts);
    }, 2200 + q.memory.length * 1100);
  }

  function drawSlots() {
    const q = Q.q, need = (q.build || q.order || q.memory).length, got = Q.used || [];
    $('#slots').innerHTML = Array.from({ length: need }, (_, i) => got[i] === undefined ? '<span class="slot"></span>' : `<button class="slot full" data-unslot="${i}">${q.memory ? pic(q.tiles[got[i]]) : h(q.tiles[got[i]])}</button>`).join('');
    $$('[data-tile]').forEach(b => { const on = got.includes(+b.dataset.tile); b.disabled = on || got.length >= need; b.classList.toggle('used', on); });
    Q.ans = got.length === need ? got.map(i => q.tiles[i]) : undefined;
    $('#next').disabled = Q.ans === undefined;
  }

  function submit(ans) {
    const c = CUR(), { q, sub, step } = Q; if (!q) return;
    const m = E.mark(q, ans), ms = Math.round((Q.first && q.o ? Q.first : performance.now()) - Q.at);
    const rec = { skill: q.skill, ok: m.ok, ms };
    if (m.err) rec.err = m.err; if (m.skip) rec.skip = true;
    if (!m.ok && !m.skip) { const eg = LC.example(q, ans); if (eg) rec.eg = eg; }
    const st = (c.a.stages[sub] = c.a.stages[sub] || []), k = step - fromOf(c, sub); (st[k] = st[k] || []).push(rec);
    Q = null; LC.sound.stop();
    if (E.where(sub, st, fromOf(c, sub)) < 0) { c.lastP = null; if (c.a.teacher && LC.bank[sub].aloud) c.phase = 'aloud'; else { c.si++; c.phase = 'stop'; } $('.boat').style.setProperty('--p', 1); $('.lane').style.setProperty('--p', 1); }
    saveCur(c); test();
  }

  function aloudScreen(c, sub) {
    const al = LC.bank[sub].aloud; shell(sub, 1);
    Q = { aloud: true, flu: '' };
    $('#qa').innerHTML = `<section class="aloud"><h1 class="q">${t('aloudTitle')}</h1><p class="note">${t('aloudText')}</p>${['letters', 'words', 'story'].map(k => `<div class="al-row"><h2>${LC.ui.rows[k][LC.lang]}</h2><div class="al ${k}" lang="${sub}">${al[k].map((x, i) => `<button class="al-item" aria-pressed="false" data-al="${k}:${i}">${h(x)}</button>`).join('')}</div></div>`).join('')}
      <div class="al-row"><h2>${t('aloudHow')}</h2><div class="chips half">${Object.keys(LC.ui.flu).map(f => `<label><input type="radio" name="flu" value="${f}"><span>${LC.ui.flu[f][LC.lang]}</span></label>`).join('')}</div></div></section>
      <div class="foot-bar"><span></span><button class="btn" id="next" data-act="aloud-done" disabled>${t('aloudDone')}${icon('go')}</button></div>`;
  }

  function finish(c) {
    c.a.done = Date.now(); if (!S.save(c.a)) toast(LC.lang === 'ml' ? 'ഈ ഉപകരണത്തിൽ സേവ് ചെയ്യാനായില്ല. ഇപ്പോൾത്തന്നെ ഷെയർ ചെയ്യൂ.' : 'This device could not save the result. Share or print it now.', 12000); S.del('current');
    location.replace('#/r/' + c.a.id);
  }

  /* --------------------------------------------------------------- RESULT */
  function stairs(rep, prev) {
    const at = n => rep.subs.filter(s => s.level === n).map(s => pin(s.sub)).join('');
    const ghost = n => rep.growth.filter(g => g.from === n && g.from !== g.to).map(g => pin(g.sub, 'ghost')).join('');
    return `<div class="stairs" role="img" aria-label="${h(rep.subs.map(s => LC.subjects[s.sub].en + ' step ' + s.level + ' of ' + s.top).join(', '))}">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => `<div class="st s${n}">${n ? '' : `<div class="rider">${pic('m-thumb', 'kid', '')}${pic('boat', 'hull', '')}</div>`}<div class="pins">${at(n)}${ghost(n)}</div><div class="block"><b>${n || ''}</b></div></div>`).join('')}<i class="sea"></i></div>`;
  }
  const STAT = { ready: { en: 'At class level', ml: 'ക്ലാസിനൊപ്പം', ic: 'yes' }, support: { en: 'Needs some support', ml: 'ചെറിയ സഹായം വേണം', ic: 'half' }, remedial: { en: 'Needs a remedial course', ml: 'പ്രത്യേക പരിശീലനം വേണം', ic: 'no' } };
  const stat = (k, l) => `<span class="stat ${k}">${icon(STAT[k].ic)}${STAT[k][l || LC.lang]}</span>`;

  function parentNote(a, rep, L) {
    const f = a.name.trim().split(/\s+/)[0], N = s => LC.subjects[s][L], ste = s => LC.subjects[s.sub].steps[L][s.level - 1];
    const strong = rep.subs.filter(s => s.status === 'ready'), need = rep.focus;
    const tips = need.length ? need.map(s => ({ s: N(s.sub), t: LC.plan[s.sub][s.next - 1].home[L === 'ml' ? 1 : 0] })) : [{ s: '', t: LC.homeDone[L === 'ml' ? 1 : 0] }];
    const rows = rep.subs.map(s => ({ s, line: s.level ? (L === 'ml' ? `${s.level}-ാം ഘട്ടത്തിൽ എത്തി (${ste(s)})` : `has reached step ${s.level} of ${s.top} (${ste(s)})`) : (L === 'ml' ? 'ആദ്യ ഘട്ടം തുടങ്ങുന്നു' : 'is starting on the first step') }));
    const intro = L === 'ml'
      ? `${f} ശ്രദ്ധയോടെ പരിശോധന പൂർത്തിയാക്കി.` + (strong.length ? ` ${strong.map(s => N(s.sub)).join(', ')} ക്ലാസിനൊത്ത നിലയിലാണ്.` : '') + (need.length ? ` ഇപ്പോൾ കൂടുതൽ ശ്രദ്ധ വേണ്ടത്: ${need.map(s => N(s.sub)).join(', ')}.` : ' ഇങ്ങനെതന്നെ മുന്നോട്ടു പോകട്ടെ.')
      : `${f} worked through the whole check.` + (strong.length ? ` ${E.listEn(strong.map(s => N(s.sub)))} ${strong.length > 1 ? 'are' : 'is'} where we expect for class ${a.cls}.` : '') + (need.length ? ` The next thing to work on is ${E.listEn(need.map(s => N(s.sub)))}.` : ' Keep going the same way.');
    const grow = rep.growth.filter(g => g.to > g.from).map(g => L === 'ml' ? `${N(g.sub)}: ${g.from}-ൽ നിന്ന് ${g.to}-ലേക്ക്` : `${N(g.sub)}: step ${g.from} to step ${g.to}`);
    const text = [`*${a.name}* (${L === 'ml' ? 'ക്ലാസ്' : 'class'} ${a.cls}), ${date(a.done)}`, '', intro, '', ...rows.map(r => `• ${N(r.s.sub)}: ${r.line}`), ...(grow.length ? ['', (L === 'ml' ? 'മുന്നേറ്റം: ' : 'Steps climbed: ') + grow.join('; ')] : []), '', L === 'ml' ? 'വീട്ടിൽ ചെയ്യാവുന്നത്:' : 'What you can do at home:', ...tips.map(x => `• ${x.s ? x.s + ': ' : ''}${x.t}`), ...(C.agencyName ? ['', C.agencyName + (C.agencyPhone ? ', ' + C.agencyPhone : '')] : [])].join('\n');
    return { intro, rows, tips, grow, text };
  }

  let shown = null;
  function result(a, opts) {
    if (!a) { setView(`${top()}<main class="wrap narrow empty">${pic('m-think', 'mascot', '')}<h1>${LC.lang === 'ml' ? 'ഈ ഫലം ഇവിടെയില്ല' : 'This result is not on this device'}</h1><p>${LC.lang === 'ml' ? 'പരിശോധന എടുത്ത ഉപകരണത്തിൽ തുറക്കൂ, അല്ലെങ്കിൽ സ്റ്റാഫ് പേജിൽ നോക്കൂ.' : 'Open it on the phone or tablet where the check was taken, or find it on the staff page.'}</p><a class="btn" href="#/staff">${t('staff')}</a></main>`, 'setup'); return; }
    const hist = (opts && opts.history) || S.history(a), prev = hist[hist.length - 1], rep = E.report(a, prev), L = LC.lang, f = a.name.trim().split(/\s+/)[0], pn = parentNote(a, rep, L);
    shown = { a, rep, pn };
    const steps = s => LC.subjects[s.sub].steps.en, all = a.sample || !!(opts && opts.back);
    const li = (arr, ic) => arr.map(x => `<li class="${x.state}">${icon(ic || (x.state === 'strong' ? 'yes' : x.state === 'growing' ? 'half' : 'no'))}<span>${LC.skills[x.key][0]}</span></li>`).join('');
    const subCard = s => {
      const st = a.stages[s.sub], good = s.skills.filter(x => x.state === 'strong'), need = s.skills.filter(x => x.state !== 'strong'), o = a.oral && a.oral[s.sub];
      return `<details class="sub" ${rep.focus.includes(s) || !rep.focus.length ? 'open' : ''} style="--c:${LC.subjects[s.sub].color};--s:${LC.subjects[s.sub].soft}">
        <summary>${pin(s.sub)}<span class="sum"><h3>${sname(s.sub, 'en')}</h3><small>step ${s.level} of ${s.top}</small>${stat(s.status, 'en')}</span>${icon('go')}</summary>
        <div class="sub-in"><table class="steps"><caption>Right answers at each step</caption><tbody>${steps(s).map((n, i) => { const g = st[i - (s.from || 0)], r = i < (s.from || 0) ? -2 : g ? g.filter(x => x.ok).length : -1; return `<tr class="${i < s.level ? 'on' : ''}"><th scope="row">${i + 1}. ${n}</th><td>${r === -2 ? '<span class="nt">skipped, counted as known</span>' : r < 0 ? '<span class="nt">not reached</span>' : `<span class="dots" aria-hidden="true">${[0, 1, 2, 3].map(k => `<i class="${k < r ? 'f' : ''}"></i>`).join('')}</span><span class="num">${r} of 4</span>`}</td><td class="exp">${i + 1 === s.expected ? 'Class ' + a.cls + ' level' : ''}</td></tr>`; }).join('')}</tbody></table>
        <div class="lists">${good.length ? `<div><h4>Can do</h4><p class="can">${good.map(x => LC.skills[x.key][0]).join(', ').replace(/, (\w)/g, (m, c) => ', ' + c.toLowerCase())}.</p></div>` : ''}${need.length ? `<div><h4>Still learning</h4><ul class="sk">${li(need)}</ul></div>` : ''}</div></div>
        ${s.mistakes.length ? `<h4>Why answers went wrong</h4><ul class="why">${s.mistakes.slice(0, 3).map(m => `<li><b>${LC.mistakes[m.key].en}</b>${m.eg ? `<q>${h(m.eg)}</q>` : ''}<p><span>Try this:</span> ${LC.mistakes[m.key].fix}</p></li>`).join('')}</ul>` : ''}
        ${o ? `<p class="oral">Reading aloud: letters ${o.letters.ok} of ${o.letters.n}, words ${o.words.ok} of ${o.words.n}, sentences ${o.story.ok} of ${o.story.n}. ${o.flu ? 'Read ' + LC.ui.flu[o.flu].en.toLowerCase().replace('could not read', 'only with help') + '.' : ''}</p>` : ''}
        ${s.notes.map(n => `<p class="oral">${h(n)}</p>`).join('')}${s.done ? `<p class="oral">${LC.planDone[s.sub]}</p>` : ''}</details>`;
    };
    setView(`${top(opts && opts.back ? `<a class="txt" href="${opts.back}">${L === 'ml' ? 'പട്ടിക' : 'All students'}</a>` : '')}
    ${a.sample ? `<p class="sample-tag">${L === 'ml' ? 'ഇത് ഒരു മാതൃകയാണ്. യഥാർത്ഥ കുട്ടിയല്ല.' : 'Sample report. This is not a real student.'}</p>` : ''}
    <section class="yay"><div class="wrap">
      <div class="yay-t"><h1>${opts && opts.back ? h(a.name) : `${t('done')}, ${h(f)}!`}</h1><p>${opts && opts.back ? `Class ${a.cls}, ${a.when === 'end' ? 'after the course' : 'after orientation'}, ${date(a.done)}` : t('doneText')}</p>${opts && opts.back ? '' : `<p class="print-only">${h(a.name)}, ${L === 'ml' ? 'ക്ലാസ്' : 'class'} ${a.cls}, ${t(a.when === 'end' ? 'whenEnd' : 'whenStart').toLowerCase()}, ${date(a.done)}</p>`}</div>
      <div class="yay-pic">${stairs(rep)}</div>
      <ul class="reach">${rep.subs.map(s => { const g = rep.growth.find(x => x.sub === s.sub); return `<li>${pin(s.sub)}<b>${sname(s.sub)}</b><span>${s.level ? `${t('step')} ${s.level}: ${LC.subjects[s.sub].steps[L][s.level - 1]}` : t('startStep')}${g && g.to !== g.from ? ` <em>${L === 'ml' ? `മുമ്പ് ${g.from}` : `was step ${g.from}`}</em>` : ''}</span></li>`; }).join('')}</ul>
    </div></section>
    <main class="wrap report">
      <section class="parent"><h2>${t('parentHead')}</h2><p class="big">${h(pn.intro)}</p>${pn.grow.length ? `<p><b>${L === 'ml' ? 'കഴിഞ്ഞ തവണത്തേക്കാൾ മുന്നേറിയത്' : 'Steps climbed since last time'}:</b> ${pn.grow.join('; ')}.</p>` : ''}<h3>${L === 'ml' ? 'വീട്ടിൽ ചെയ്യാവുന്നത്' : 'What you can do at home'}</h3><ul class="tips">${pn.tips.map(x => `<li>${x.s ? `<b>${x.s}</b> ` : ''}${x.t}</li>`).join('')}</ul>
        <div class="row"><button class="btn" data-act="share">${icon('share')}${t('share')}</button><button class="btn plain" data-act="print">${icon('print')}${t('print')}</button></div></section>
      ${all ? '' : `<section class="openfull no-print"><h2>${t('teacherHead')}</h2><p>${L === 'ml' ? 'ഏത് കോഴ്സ് വേണം, എന്തുകൊണ്ട് തെറ്റി, നാല് ആഴ്ചത്തെ പദ്ധതി.' : 'Suggested course, why answers went wrong, and a four-week plan.'}</p><button class="btn plain" data-act="full">${L === 'ml' ? 'ടീച്ചർക്കുള്ള റിപ്പോർട്ട് തുറക്കാം' : 'Open the teacher report'}</button></section>`}
      <div id="full" ${all ? '' : 'hidden'}>
      <section class="teacher"><h2>${t('teacherHead')}</h2>
        ${rep.trust.ok ? '' : `<p class="warn"><b>Check again before deciding.</b> ${h(rep.trust.text)}</p>`}
        <div class="course ${rep.course.kind}"><p>Suggested course</p><h3>${h(rep.course.title)}</h3>${rep.course.text ? `<p>${h(rep.course.text)}</p>` : ''}</div>
        <div class="two"><div><h3>What we learnt about ${h(f)}</h3>${rep.lines.map(x => `<p>${h(x)}</p>`).join('') || '<p>All checked subjects are at class level.</p>'}</div>
        ${rep.style.length ? `<div><h3>How to teach ${h(f)}</h3><ul class="dots-list">${rep.style.map(x => `<li>${h(x)}</li>`).join('')}</ul></div>` : ''}</div></section>
      <section><h2>Subject by subject</h2>${rep.subs.map(subCard).join('')}</section>
      ${rep.think.length ? `<section><h2>Thinking skills</h2><p>Four kinds of puzzle, two of each. They show how a child likes to work. They are not an intelligence test.</p><ul class="think">${rep.think.map(x => `<li class="${x.state}">${icon(x.state === 'strong' ? 'yes' : x.state === 'growing' ? 'half' : 'no')}<b>${LC.skills[x.key][0]}</b><span>${x.ok} of ${x.n}</span></li>`).join('')}</ul></section>` : ''}
      ${rep.weeks.length ? `<section><h2>Four-week plan</h2>${rep.weeks.map(w => `<article class="plan" style="--c:${LC.subjects[w.sub].color}"><header>${pin(w.sub)}<h3>${sname(w.sub, 'en')}, step ${w.step}: ${LC.subjects[w.sub].steps.en[w.step - 1]}</h3></header><p class="goal"><b>Goal:</b> ${w.plan.goal}.</p><div class="two"><div><h4>Every day, 20 minutes</h4><ul class="dots-list">${w.plan.day.map(d => `<li>${d}</li>`).join('')}</ul><p><b>Use:</b> ${w.plan.use}.</p></div><dl>${w.rows.map(r => `<dt>${r[0]}</dt><dd>${h(r[1])}</dd>`).join('')}</dl></div></article>`).join('')}${rep.later.length ? `<p>${h(E.listEn(rep.later.map(x => LC.subjects[x].en)))} also ${rep.later.length > 1 ? 'need' : 'needs'} work. Start ${rep.later.length > 1 ? 'them' : 'it'} after these four weeks, so the child is not overloaded.</p>` : ''}</section>` : ''}
      <section class="fine"><h2>About this result</h2>${rep.trust.ok ? `<p>${h(rep.trust.text)}</p>` : ''}<p>${a.subs.length} subject${a.subs.length > 1 ? 's' : ''}, about ${rep.minutes} minutes of answering, ${a.teacher ? 'with a teacher' : 'without a teacher'}, on ${date(a.done)}. “Class level” uses the table in config.js, which your teachers can adjust. Use this with what you see in class, not in place of it.</p>${C.agencyName ? `<p><b>${h(C.agencyName)}</b> ${h(C.agencyPhone)}</p>` : ''}</section>
      </div>
      <div class="row no-print"><a class="btn plain" href="${opts && opts.back || '#/new'}">${opts && opts.back ? 'Back to all students' : t('another')}</a>${opts && opts.back && S.find(a.id) ? '<button class="btn plain" data-act="erase">Delete this result</button>' : ''}</div>
    </main>`, 'result');
  }

  /* ---------------------------------------------------------------- STAFF */
  let open = false, remote = null, flt = { q: '', cls: '', when: '', tab: 'list' };
  const people = () => {
    const m = new Map(); (remote || []).concat(S.all()).forEach(a => m.set(a.id, a));
    return [...m.values()].filter(a => a.done).sort((x, y) => y.done - x.done);
  };
  const before = (a, list) => list.filter(x => x.id !== a.id && !x.sample === !a.sample && S.same(x, a) && x.done < a.done).sort((x, y) => x.done - y.done);

  function staff() {
    if (!open) return gate();
    const list = people(), view = list.filter(a => (!flt.q || a.name.toLowerCase().includes(flt.q.toLowerCase()) || String(a.code).includes(flt.q)) && (!flt.cls || a.cls === +flt.cls) && (!flt.when || a.when === flt.when)).map(a => ({ a, rep: E.report(a, before(a, list).pop()) }));
    const tabs = { list: 'Students', groups: 'Teaching groups', picture: 'Class picture' }, rem = view.filter(v => v.rep.course.kind === 'remedial').length, wait = S.waiting();
    setView(`${top()}<main class="wrap staff">
      <div class="staff-top"><div><h1>Students</h1><p>${list.length ? `${view.length} ${view.length === 1 ? 'check' : 'checks'} shown. ${rem} ${rem === 1 ? 'suggests' : 'suggest'} a remedial course.` : 'No checks yet.'}${wait ? ` ${wait} waiting for internet.` : ''}</p></div><a class="btn" href="#/new">New check</a></div>
      ${list.length ? `<div class="filters"><label>Find<input id="s-q" type="search" value="${h(flt.q)}" placeholder="Name or number"></label><label>Class<select id="s-cls"><option value="">All</option>${[...new Set(list.map(a => a.cls))].sort((x, y) => x - y).map(c => `<option ${flt.cls === String(c) ? 'selected' : ''}>${c}</option>`).join('')}</select></label><label>Taken<select id="s-when"><option value="">Any time</option><option value="start" ${flt.when === 'start' ? 'selected' : ''}>After orientation</option><option value="end" ${flt.when === 'end' ? 'selected' : ''}>After the course</option></select></label></div>
      <div class="tabs" role="tablist">${Object.keys(tabs).map(k => `<button role="tab" aria-selected="${flt.tab === k}" data-tab="${k}">${tabs[k]}</button>`).join('')}</div>
      <div id="pane">${!view.length ? '<p class="none">No student matches. Clear the search or choose another class.</p>' : flt.tab === 'list' ? listPane(view) : flt.tab === 'groups' ? groupPane(view) : picturePane(view)}</div>`
      : `<div class="none">${pic('m-think', 'mascot', '')}<p>Results appear here as soon as a child finishes a check on this device${C.sheetUrl ? ', or on any device connected to your sheet' : ''}. To see how this page works, load the sample class.</p></div>`}
      <section class="tools"><h2>Data</h2><div class="row"><button class="btn plain" data-act="csv" ${list.length ? '' : 'disabled'}>Download for Excel</button><button class="btn plain" data-act="backup" ${list.length ? '' : 'disabled'}>Download backup</button><label class="btn plain">Restore backup<input type="file" id="restore" accept="application/json" hidden></label>${S.all().some(a => a.sample) ? '<button class="btn plain" data-act="unsample">Remove sample class</button>' : '<button class="btn plain" data-act="sample">Load sample class</button>'}<a class="btn plain" href="#/sample">See a sample report</a><button class="btn plain" data-act="lock">Lock this page</button></div><p>${C.sheetUrl ? 'Connected to your Google Sheet.' : 'Results are only on this device. To collect results from every phone and tablet in one Google Sheet, follow google-sheet/SETUP.md.'}</p></section>
    </main>`, 'staffv');
  }

  const badge = (s, g) => `<span class="bd" style="--c:${LC.subjects[s.sub].color}" title="${LC.subjects[s.sub].en}: step ${s.level} of ${s.top}${g ? ', was ' + g.from : ''}"><i lang="${s.sub === 'ml' || s.sub === 'hi' ? s.sub : 'en'}">${GLYPH[s.sub]}</i>${g && g.from !== g.to ? `<s>${g.from}</s>` : ''}<b>${s.level}</b></span>`;
  const listPane = v => `<ul class="srows">${v.map(({ a, rep }) => `<li><a href="#/s/${a.id}"><span class="nm"><b>${h(a.name)}</b>${a.sample ? '<i class="smp">sample</i>' : ''}<small>Class ${a.cls}, ${a.when === 'end' ? 'after course' : 'orientation'}, ${date(a.done)}</small></span><span class="bds">${rep.subs.map(s => badge(s, rep.growth.find(g => g.sub === s.sub))).join('')}</span><span class="cr ${rep.course.kind}">${h(rep.course.title)}</span>${icon('go')}</a></li>`).join('')}</ul><p class="key">The number is the step reached out of 8. A crossed-out number is the earlier result.</p>`;

  // only the latest check of each child counts for groups and the class picture
  const latest = v => { const out = []; v.forEach(x => { if (!out.some(y => !y.a.sample === !x.a.sample && S.same(y.a, x.a))) out.push(x); }); return out; };
  const groupPane = v => { const L = latest(v); return LC.order.filter(s => L.some(x => x.rep.subs.some(r => r.sub === s))).map(s => `<section class="grp"><h2>${pin(s)}${LC.subjects[s].en}</h2><div class="g3">${['A', 'B', 'C', 'D'].map(g => { const m = L.map(x => ({ a: x.a, r: x.rep.subs.find(r => r.sub === s) })).filter(x => x.r && x.r.group === g).sort((x, y) => x.r.level - y.r.level), nx = {}; m.forEach(x => { if (!x.r.done) nx[x.r.next] = (nx[x.r.next] || 0) + 1; }); const tp = Object.keys(nx).sort((x, y) => nx[y] - nx[x])[0]; return `<div class="gcol"><h3>${E.GROUPS[g]} <small>${{ A: 'steps 0 and 1', B: 'steps 2 and 3', C: 'steps 4 and 5', D: 'steps 6 to 8' }[g]}</small></h3>${m.length ? `<ul>${m.map(x => `<li><a href="#/s/${x.a.id}">${h(x.a.name)}</a> <small>class ${x.a.cls}, step ${x.r.level}</small></li>`).join('')}</ul>${tp ? `<p><b>Teach next:</b> ${LC.plan[s][tp - 1].goal}.</p>` : '<p>Ready for class-level work.</p>'}` : '<p class="nobody">Nobody</p>'}</div>`; }).join('')}</div></section>`).join(''); };

  const picturePane = v => {
    const L = latest(v), mk = {};
    L.forEach(x => x.rep.subs.forEach(r => r.mistakes.forEach(m => { const k = r.sub + '|' + m.key; (mk[k] = mk[k] || new Set()).add(x.a.name); })));
    const top8 = Object.keys(mk).map(k => ({ k, n: mk[k].size, who: [...mk[k]] })).filter(x => x.n > 1).sort((x, y) => y.n - x.n).slice(0, 8);
    const ink = p => (p > .75 ? '#fff' : '#0B1550'), bg = p => (p ? `color-mix(in oklab, #0A6672 ${Math.round(14 + p * 86)}%, #fff)` : '#F4F8FA');
    return `<section><h2>How many students are on each step</h2><div class="heat"><table><thead><tr><th></th><th scope="col">Start</th>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<th scope="col">Step ${n}</th>`).join('')}</tr></thead><tbody>${LC.order.map(s => { const r = L.map(x => ({ n: x.a.name, r: x.rep.subs.find(y => y.sub === s) })).filter(x => x.r); if (!r.length) return ''; return `<tr><th scope="row">${pin(s)}<span>${LC.subjects[s].en}</span></th>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => { const w = r.filter(x => x.r.level === n), p = w.length / r.length; return `<td style="background:${bg(p)};color:${ink(p)}" title="${h(w.map(x => x.n).join(', ') || 'Nobody')}">${w.length || ''}</td>`; }).join('')}</tr>`; }).join('')}</tbody></table></div><p class="key">Darker means more of the class is on that step. Latest check of each student only.</p></section>
      <section><h2>Mistakes shared by several students</h2>${top8.length ? `<ol class="shared">${top8.map(x => { const [s, m] = x.k.split('|'); return `<li>${pin(s)}<div><b>${LC.mistakes[m].en}</b><p>${x.n} students: ${h(x.who.join(', '))}</p><p><span>Try this:</span> ${LC.mistakes[m].fix}</p></div></li>`; }).join('')}</ol>` : '<p>No mistake is shared by two or more students yet.</p>'}</section>`;
  };

  function gate() {
    const net = !!C.sheetUrl, has = S.get('pin', null);
    setView(`${top()}<main class="wrap narrow"><form id="gate" class="gate"><h1>${net ? 'Staff sign in' : has ? 'Enter the staff PIN' : 'Set a staff PIN'}</h1><p>${net ? 'Use the staff key you chose when setting up the Google Sheet.' : has ? 'This is the PIN set on this device.' : 'Choose 4 to 8 digits. It keeps children out of the results on this device. It is a simple lock, so also lock the phone or tablet itself.'}</p><label class="field" for="g-pin"><span>${net ? 'Staff key' : 'PIN'}</span><input id="g-pin" type="password" ${net ? '' : 'inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8"'} autocomplete="off" required></label><em class="err" id="g-err" hidden></em><button class="btn wide">${has || net ? 'Open' : 'Save PIN'}</button>${has && !net ? '<p class="key">Forgot the PIN? README.md, in the website folder, shows how to set a new one.</p>' : ''}</form></main>`, 'setup');
    $('#g-pin').focus();
    $('#gate').addEventListener('submit', async e => {
      e.preventDefault(); const v = $('#g-pin').value.trim(), err = m => { const x = $('#g-err'); x.textContent = m; x.hidden = false; };
      if (net) { const b = $('#gate .btn'); b.disabled = true; b.textContent = 'Opening…'; try { const r = await S.call({ action: 'list', key: v }); if (!r.ok) throw Error(r.error); remote = (r.attempts || []).map(S.clean).filter(Boolean); open = true; staff(); } catch (x) { b.disabled = false; b.textContent = 'Open'; err(x.message === 'key' ? 'That key is not right.' : 'Could not reach the sheet. Check the internet and try again.'); } return; }
      if (!/^\d{4,8}$/.test(v)) return err('Use 4 to 8 digits.');
      const x = E.hash('staff' + v); if (has === null) S.set('pin', x); else if (has !== x) return err('That PIN is not right.');
      open = true; staff();
    });
  }

  function csv() {
    const q = v => { let s = String(v === undefined || v === null ? '' : v); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const list = people(), rows = [['Name', 'Class', 'Number or phone', 'Taken', 'Date', ...LC.order.map(s => LC.subjects[s].en + ' step'), 'Suggested course', 'Teach first', 'Main mistakes', 'Learns best by', 'Likes', 'Reliable', 'Sample']];
    list.forEach(a => { const r = E.report(a); rows.push([a.name, a.cls, a.code, a.when === 'end' ? 'After course' : 'After orientation', date(a.done), ...LC.order.map(s => { const x = r.subs.find(y => y.sub === s); return x ? x.level : ''; }), r.course.title, r.focus.map(f => LC.subjects[f.sub].en + ' step ' + f.next + ', ' + LC.subjects[f.sub].steps.en[f.next - 1]).join('; '), r.subs.flatMap(s => s.mistakes.slice(0, 1).map(m => LC.subjects[s.sub].en + ': ' + LC.mistakes[m.key].en)).join(' '), a.about.helps || '', a.about.love || '', r.trust.ok ? 'Yes' : 'Repeat with teacher', a.sample ? 'Sample' : '']); });
    download('student-levels.csv', '﻿' + rows.map(r => r.map(q).join(',')).join('\r\n'), 'text/csv');
  }

  /* --------------------------------------------------------------- EVENTS */
  const pick = (btn, sel) => { $$(sel).forEach(b => { b.classList.toggle('on', b === btn); b.setAttribute('aria-checked', b === btn); }); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button,[data-act]'); if (!b) return; const d = b.dataset;
    if (d.lang) { LC.lang = d.lang; S.set('lang', d.lang); route(); return; }
    if (d.about) { const c = CUR(); pick(b, '[data-about]'); c.a.about[LC.about[c.i].id] = d.about; LC.sound.stop(); $$('[data-about]').forEach(x => { x.disabled = true; }); setTimeout(() => { c.i++; if (c.i >= LC.about.length) { c.phase = 'stop'; c.si = 0; } saveCur(c); if (location.hash === '#/test') test(); }, 450); return; }
    if (d.opt !== undefined && Q) { if (!Q.first) Q.first = performance.now(); Q.ans = Q.q.opts[+d.opt]; pick(b, '[data-opt]'); $('#next').disabled = false; return; }
    if (d.cell !== undefined && Q) { const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); Q.ans = $$('.cell.on').map(x => +x.dataset.cell); $('#next').disabled = !Q.ans.length; return; }
    if (d.tile !== undefined && Q) { (Q.used = Q.used || []).push(+d.tile); drawSlots(); return; }
    if (d.unslot !== undefined && Q) { Q.used.splice(+d.unslot, 1); drawSlots(); return; }
    if (d.num !== undefined && Q) return key(d.num);
    if (d.al) { const on = b.classList.toggle('miss'); b.setAttribute('aria-pressed', on); return; }
    if (d.tab) { flt.tab = d.tab; staff(); return; }
    const act = {
      say: () => Q && LC.sound.play(Q.parts, Q.on), 'about-back': () => { const c = CUR(); c.i = Math.max(0, c.i - 1); saveCur(c); test(); }, sayq: () => Q && LC.sound.play([[Q.sub, Q.q.q]]),
      next: () => Q && Q.ans !== undefined && submit(Q.ans), skip: () => Q && Q.q && performance.now() - Q.at > 500 && submit(null), // a double tap must not skip two questions
      ready: () => { const c = CUR(); c.phase = 'q'; saveCur(c); test(); },
      pause: () => { LC.sound.stop(); dialog(t('pauseTitle'), t('pauseText'), `<button class="btn" data-act="resume">${t('keepGoing')}</button><button class="btn plain" data-act="leave">${t('stopNow')}</button>`); },
      full: () => { $('#full').hidden = false; b.closest('section').remove(); $('#full').scrollIntoView({ behavior: 'smooth' }); },
      erase: () => dialog('Delete this result?', `${h(shown.a.name)}, class ${shown.a.cls}, ${date(shown.a.done)}. It cannot be brought back${C.sheetUrl ? '. The copy in the Google Sheet stays until you delete its row' : ''}.`, '<button class="btn" data-act="erase-yes">Delete</button><button class="btn plain" data-act="close">Keep it</button>'),
      'erase-yes': () => { S.remove(shown.a.id); $('.dlg').close(); location.hash = '#/staff'; toast('Result deleted'); }, close: () => $('.dlg').close(),
      resume: () => { $('.dlg').close(); if (Q && Q.q && !Q.ans) Q.at = performance.now(); }, leave: () => { $('.dlg').close(); location.hash = '#/'; },
      'aloud-done': () => { const c = CUR(), sub = seq(c.a)[c.si], al = LC.bank[sub].aloud, o = { flu: ($('[name=flu]:checked') || {}).value || '' }; ['letters', 'words', 'story'].forEach(k => { const miss = $$(`.al.${k} .miss`).map(x => x.textContent); o[k] = { n: al[k].length, ok: al[k].length - miss.length, missed: miss }; }); c.a.oral[sub] = o; c.si++; c.phase = 'stop'; saveCur(c); test(); },
      print: () => ($$('.sub').forEach(x => { x.open = true; }), window.print()),
      share: async () => { const tx = shown.pn.text; if (!navigator.share) { window.open('https://wa.me/?text=' + encodeURIComponent(tx), '_blank', 'noopener'); return; }
        try { await navigator.share({ text: tx }); } catch (x) {
          if (x.name === 'AbortError') return; // closed by the person
          try { await navigator.clipboard.writeText(tx); toast(LC.lang === 'ml' ? 'കുറിപ്പ് കോപ്പി ചെയ്തു. വാട്സ്ആപ്പിൽ പേസ്റ്റ് ചെയ്യൂ.' : 'Note copied. Paste it in WhatsApp.', 5000); } catch (y) { toast(LC.lang === 'ml' ? 'ഷെയർ ചെയ്യാനായില്ല. പ്രിന്റ് ഉപയോഗിക്കൂ.' : 'Sharing is blocked here. Use Print instead.', 5000); }
        } },
      csv, backup: () => download('student-level-backup.json', JSON.stringify(people()), 'application/json'),
      sample: () => { S.merge(LC.sample.list(Date.now())); staff(); toast('Sample class loaded'); }, unsample: () => { S.set('attempts', S.all().filter(a => !a.sample)); staff(); toast('Sample class removed'); },
      lock: () => { open = false; remote = null; location.hash = '#/'; }
    }[d.act]; if (act) act();
  });
  function key(k) {
    let v = Q.ans === undefined ? '' : String(Q.ans);
    if (k === 'clear') v = ''; else if (k === 'back') v = v.slice(0, -1); else if (v.length < 4) v = (v === '0' ? '' : v) + k;
    Q.ans = v === '' ? undefined : v; $('#numbox').textContent = v || ' '; $('#next').disabled = v === '';
  }
  document.addEventListener('keydown', e => {
    if (!Q || !Q.q || $('.dlg') || e.ctrlKey || e.metaKey || e.altKey) return;
    if ($('#numbox')) { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('back'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && Q.ans !== undefined) submit(Q.ans); return; }
    if (Q.q.o && /^[1-4]$/.test(e.key)) { const b = $$('[data-opt]')[+e.key - 1]; if (b) b.click(); }
    else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && Q.ans !== undefined) submit(Q.ans);
  });
  document.addEventListener('change', e => {
    if (e.target.name === 'flu') $('#next').disabled = false;
    if (e.target.id === 's-cls') { flt.cls = e.target.value; staff(); } if (e.target.id === 's-when') { flt.when = e.target.value; staff(); }
    if (e.target.id === 'restore' && e.target.files[0]) e.target.files[0].text().then(x => { const n = S.merge(JSON.parse(x)); staff(); toast(n + ' results restored'); }).catch(() => toast('That file is not a backup from this page.'));
  });
  let typing; document.addEventListener('input', e => { if (e.target.id === 's-q') { clearTimeout(typing); typing = setTimeout(() => { flt.q = e.target.value; staff(); const x = $('#s-q'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 250); } });
  S.onsync = () => { if (location.hash === '#/staff' && open && document.activeElement.id !== 's-q') staff(); };

  /* -------------------------------------------------------------- ROUTER */
  function route() {
    const [r, id] = location.hash.replace(/^#\/?/, '').split('/');
    if (r === 'test') return test();
    Q = null;
    if (r === 'new') return setup();
    if (r === 'r') return result(S.find(id));
    if (r === 'sample') { const l = LC.sample.list(Date.now()); return result(l[0], { history: [] }); }
    if (r === 'new-pin') { S.del('pin'); open = false; history.replaceState(null, '', '#/staff'); return staff(); }
    if (r === 'staff') return staff();
    if (r === 's') { if (!open) return gate(); const l = people(), a = l.find(x => x.id === id); return result(a, { history: a ? before(a, l) : [], back: '#/staff' }); }
    home();
  }
  window.addEventListener('hashchange', route);
  route(); S.sync();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => r.active && r.active.postMessage('audio'), 3000)).catch(() => {}));
})();
