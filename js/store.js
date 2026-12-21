/* SAVING: everything is written to this device first, then sent to the agency's Google Sheet when one is set up.
   If the internet is down, results wait in a queue and are sent later. */
(function () {
  const LC = (window.LC = window.LC || {});
  const K = 'level.';
  // results saved by the first version used another prefix: carry them over once
  try { for (const k of ['attempts', 'queue', 'current', 'lang']) { const o = 'padavu.' + k, v = localStorage.getItem(o); if (v !== null) { if (localStorage.getItem(K + k) === null) localStorage.setItem(K + k, v); localStorage.removeItem(o); } } localStorage.removeItem('padavu.pin'); } catch (e) { /* storage is blocked */ }
  let memory = {}; // used when the browser blocks storage (private windows)
  const get = (k, d) => { try { const v = localStorage.getItem(K + k); return v === null ? (k in memory ? memory[k] : d) : JSON.parse(v); } catch (e) { return k in memory ? memory[k] : d; } };
  const set = (k, v) => { memory[k] = v; try { localStorage.setItem(K + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const del = k => { delete memory[k]; try { localStorage.removeItem(K + k); } catch (e) {} };

  const all = () => get('attempts', []);
  const norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  // the same child: same admission number if both have one, otherwise the same name in the same class
  const same = (a, b) => (a.code && b.code ? norm(a.code) === norm(b.code) : norm(a.name) === norm(b.name) && a.cls === b.cls);

  /* Results from a backup file or the sheet are checked piece by piece, so one damaged or
     hand-made row can never break the staff page. Returns null if it is not a usable result. */
  const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const str = (v, n) => String(v === undefined || v === null ? '' : v).slice(0, n);
  const num = (v, lo, hi) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : lo; };
  const list = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []);
  function clean(a) {
    if (!a || typeof a !== 'object' || !/^[a-z0-9-]{4,40}$/i.test(a.id) || !str(a.name, 60).trim() || !a.stages || typeof a.stages !== 'object') return null;
    const cls = Number(a.cls), done = Number(a.done), stages = {}, oral = {}, about = {}, from = {};
    if (!(cls >= 1 && cls <= 10) || !(done > 0 && done < 8e15)) return null;
    LC.order.concat('th').forEach(s => {
      const st = list(a.stages[s], 9).map(x => list(x, 8).filter(i => i && own(LC.skills, i.skill)).map(i => {
        const r = { skill: i.skill, ok: i.ok === true, ms: num(i.ms, 0, 36e5) };
        if (own(LC.mistakes, i.err)) r.err = i.err; if (i.skip) r.skip = true; if (i.eg) r.eg = str(i.eg, 200);
        return r;
      })).filter(x => x.length);
      if (st.length) { stages[s] = st; const f = num(a.from && a.from[s], 0, 7); if (f) from[s] = f; }
      const o = a.oral && a.oral[s];
      if (o) { oral[s] = { flu: own(LC.ui.flu, o.flu) ? o.flu : '' }; ['letters', 'words', 'story'].forEach(k => { const x = o[k] || {}, n = num(x.n, 0, 40); oral[s][k] = { n, ok: num(x.ok, 0, n), missed: list(x.missed, 40).map(m => str(m, 80)) }; }); }
    });
    LC.about.forEach(q => { const v = a.about && a.about[q.id]; if (q.o.some(o => o[0] === v)) about[q.id] = v; });
    const subs = LC.order.filter(s => stages[s]); if (!subs.length) return null;
    return { id: a.id, name: str(a.name, 60).trim(), cls: Math.round(cls), code: str(a.code, 30), when: a.when === 'end' ? 'end' : 'start', teacher: !!a.teacher, lang: a.lang === 'ml' ? 'ml' : 'en', subs, version: num(a.version, 0, 2), started: num(a.started, 0, 8e15), done, about, stages, from, oral, ...(a.sample ? { sample: true } : {}) };
  }

  const store = {
    get, set, del, all, same, clean,
    find: id => all().find(a => a.id === id),
    history: a => all().filter(x => x.id !== a.id && !x.sample === !a.sample && same(x, a) && x.done < (a.done || Infinity)).sort((x, y) => x.done - y.done),
    save(a) { const list = all().filter(x => x.id !== a.id); list.push(a); const kept = set('attempts', list); if (!a.sample) { const q = get('queue', []); if (!q.includes(a.id)) q.push(a.id); set('queue', q); store.sync(); } return kept; },
    remove(id) { set('attempts', all().filter(a => a.id !== id)); set('queue', get('queue', []).filter(x => x !== id)); },
    merge(list) { const have = new Map(all().map(a => [a.id, a])); let n = 0; if (!Array.isArray(list)) throw Error('not a backup'); list.map(clean).forEach(a => { if (a && !have.has(a.id)) { have.set(a.id, a); n++; } }); set('attempts', [...have.values()]); return n; },
    waiting: () => (LC.config.sheetUrl ? get('queue', []).length : 0),

    async call(body) {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 25000);
      try {
        // text/plain keeps the request simple, so Google Apps Script accepts it from any website
        const r = await fetch(LC.config.sheetUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl.signal });
        return await r.json();
      } finally { clearTimeout(t); }
    },
    busy: false,
    async sync() {
      if (!LC.config.sheetUrl || store.busy || navigator.onLine === false) return;
      store.busy = true;
      try {
        for (const id of get('queue', [])) {
          const a = store.find(id);
          if (a) {
            const rep = LC.engine.report(a, store.history(a).pop());
            const r = await store.call({ action: 'save', attempt: a, summary: { course: rep.course.title, steps: Object.fromEntries(rep.subs.map(s => [s.sub, s.level])), needs: rep.focus.map(f => LC.subjects[f.sub].en + ': ' + LC.subjects[f.sub].steps.en[f.next - 1]).join(', ') } });
            if (r && (r.error === 'data' || r.error === 'size')) continue; // this one cannot be stored; do not hold up the others
            if (!r || !r.ok) break;
          }
          set('queue', get('queue', []).filter(x => x !== id));
        }
      } catch (e) { /* offline or blocked: keep the queue and try again later */ }
      store.busy = false;
      if (store.onsync) store.onsync();
    }
  };
  LC.store = store;
  window.addEventListener('online', () => store.sync());

  /* ---------------------------------------------------------------- SOUND */
  const player = new Audio(); player.preload = 'auto';
  let token = 0;
  const file = (lang, text) => 'assets/audio/' + LC.engine.hash(lang + ':' + text).toString(36) + '.mp3';
  const speak = (lang, text) => new Promise(done => { // only if a recording is missing
    if (!window.speechSynthesis) return done();
    const u = new SpeechSynthesisUtterance(text); u.lang = lang + '-IN'; u.rate = .85; u.onend = u.onerror = done; speechSynthesis.speak(u); setTimeout(done, 9000);
  });
  const playOne = (lang, text) => new Promise(done => {
    let over = false; const end = () => { if (!over) { over = true; done(); } };
    player.onended = end; player.onerror = () => { speak(lang, text).then(end); };
    player.src = file(lang, text);
    const p = player.play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError' || e.name === 'AbortError') end(); else speak(lang, text).then(end); });
  });
  LC.sound = {
    async play(parts, on) { // parts: [[lang, text], ...] one after the other; on(i) is told which one is playing
      const me = ++token; player.pause();
      for (const [i, [l, t]] of parts.entries()) { if (me !== token) return; if (on) on(i); await playOne(l, t); if (me !== token) return; await new Promise(r => setTimeout(r, 160)); }
    },
    stop() { token++; player.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); },
    preload(parts) { if (location.protocol.startsWith('http')) parts.forEach(([l, t]) => { fetch(file(l, t)).catch(() => {}); }); }
  };
})();
