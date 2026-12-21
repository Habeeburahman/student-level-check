/* THE ENGINE: chooses questions, marks them, finds the step, and explains the result.
   No screen code here, so it can be tested on its own (tests/engine.test.js). */
(function () {
  const LC = (window.LC = window.LC || {});
  const PASS = 3;          // a step is passed with 3 or more of its 4 questions right
  const RUSH_MS = 1300;    // a wrong answer faster than this is treated as a careless tap

  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  const shuffle = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Questions for one step. `version` (0, 1, 2) changes between a child's first and later checks. */
  function stepItems(subject, step, version, seed) {
    const st = LC.bank[subject].steps[step];
    const rnd = LC.rng(hash(subject + step + '|' + version + '|' + seed));
    const finish = (it, skill, i) => {
      const q = Object.assign({}, it, { skill, key: subject + step + i + version });
      if (q.o) { q.correct = q.o[0][0]; q.opts = shuffle(q.o.map(x => x[0]), rnd); }
      if (q.build) { q.tiles = shuffle(q.build.concat(q.extra), rnd); }
      if (q.order) { do { q.tiles = shuffle(q.order, rnd); } while (q.tiles.join(' ') === q.order.join(' ')); }
      if (q.memory) { q.tiles = shuffle(q.memory.concat(q.extra), rnd); }
      if (q.find || q.findShape) {
        const t = q.find || q.findShape, a = q.among || q.amongShapes, cells = [];
        for (let k = 0; k < q.of; k++) cells.push(k < q.n ? t : a[k % a.length]);
        q.cells = shuffle(cells, rnd); q.target = t;
      }
      return q;
    };
    if (st.story) {
      const s = st.story[version % st.story.length];
      return s.qs.map((x, i) => finish({ p: 'storyAnswer', story: { title: s.title, img: s.img, text: s.text }, q: x.q, o: x.o }, x.skill, i));
    }
    return st.slots.map((sl, i) => finish(sl.make ? sl.make(rnd) : sl.v[version % sl.v.length], sl.skill, i));
  }

  /* Mark one answer. Returns {ok, err}. `null` means the child said "I don't know this yet". */
  function mark(q, ans) {
    if (ans === null || ans === undefined) return { ok: false, err: null, skip: true };
    if (q.build) { const ok = ans.join('') === q.build.join(''); return { ok, err: ok ? null : q.err }; }
    if (q.order) {
      const s = ans.join(' '), main = q.order.join(' ');
      const ok = s === main || (q.accept || []).includes(s) || (!!q.lastFixed && ans.length === q.order.length && ans[ans.length - 1] === q.order[q.order.length - 1]);
      return { ok, err: ok ? null : q.err };
    }
    if (q.memory) return { ok: ans.join() === q.memory.join(), err: null };
    if (q.cells) { const hit = ans.filter(i => q.cells[i] === q.target).length, bad = ans.length - hit; return { ok: hit >= q.n - (q.n > 5 ? 1 : 0) && bad === 0, err: null }; }
    if (q.o) { const o = q.o.find(x => x[0] === ans); return { ok: ans === q.correct, err: ans === q.correct ? null : (o && o[1]) || null }; }
    const n = Number(ans), ok = n === q.ans;
    return { ok, err: ok ? null : (q.wrong && q.wrong[n]) || null };
  }

  /* Class groups: the look of the screens and where the climb starts (see config.js bands). */
  const band = cls => (LC.config.bands.find(b => cls <= b.upTo) || LC.config.bands[LC.config.bands.length - 1]).look;
  const TOP = sub => LC.bank[sub].steps.length;       // 8 for subjects, the thinking puzzles have their own sets
  const expectedFor = (sub, cls) => LC.config.expected[sub][Math.max(0, Math.min(10, cls))];

  /* The step a child starts on (0 = step 1). Little ones start at the bottom. Older children start a few steps
     below what their class expects, so they meet questions of their own level; if they struggle, the climb steps down. */
  function startStep(sub, cls) {
    if (sub === 'th') return band(cls) === 'little' ? 0 : 1;
    if (band(cls) === 'little') return 0;
    return Math.max(0, Math.min(TOP(sub) - 1, expectedFor(sub, cls) - 3));
  }

  /* Which step to ask next. `stages` are the steps answered so far, in order, starting at step `from`.
     Returns the step number (0-based), or -1 when this subject is finished.
     A step below `from` means: the start step was too hard, go one step down. */
  function where(sub, stages, from) {
    from = from || 0;
    const per = sub === 'th' ? 8 : 4, open = stages.findIndex(s => !s || s.length < per);
    if (open >= 0) return from + open;
    if (!stages.length) return from;
    if (sub === 'th') return -1;
    const right = s => s.filter(i => i.ok).length;
    if (right(stages[0]) < PASS && from > 0 && stages.length < 6) return from - 1;
    const top = from + stages.length - 1;
    if (top >= TOP(sub) - 1 || shouldStop(stages)) return -1;
    return top + 1;
  }

  /* Climb rule: stop early so a struggling child is not worn out. */
  function shouldStop(stages) {
    const n = stages.length, right = s => s.filter(i => i.ok).length;
    if (n >= 5) return true;
    if (n >= 2 && right(stages[n - 1]) < PASS && right(stages[n - 2]) < PASS) return true;
    return n >= 1 && right(stages[n - 1]) === 0;
  }

  /* The step reached: the highest passed step, as long as no lower step was badly missed (under 2 of 4). */
  function levelOf(stages, from) {
    let level = 0;
    if (from && stages.length && stages[0].filter(x => x.ok).length >= PASS) level = from; // steps below the start are taken as known
    for (let i = 0; i < stages.length; i++) {
      const r = stages[i].filter(x => x.ok).length;
      if (r >= PASS) level = (from || 0) + i + 1; else if (r < 2) break;
    }
    return level;
  }

  const median = a => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };

  function status(level, expected) {
    const gap = expected - level;
    return gap <= 0 ? 'ready' : gap === 1 ? 'support' : 'remedial';
  }
  const group = level => (level <= 1 ? 'A' : level <= 3 ? 'B' : level <= 5 ? 'C' : 'D');
  const GROUPS = { A: 'Foundation', B: 'Building', C: 'Fluent', D: 'Advanced' };

  function analyseSubject(sub, stages, cls, oral, from) {
    from = from || 0;
    const all = stages.flat(), level = levelOf(stages, from), top = TOP(sub);
    const expected = expectedFor(sub, cls);
    const skills = {};
    all.forEach(i => { const s = (skills[i.skill] = skills[i.skill] || { ok: 0, n: 0 }); s.n++; if (i.ok) s.ok++; });
    const list = Object.keys(skills).map(k => ({ key: k, ok: skills[k].ok, n: skills[k].n, state: skills[k].ok === skills[k].n ? 'strong' : skills[k].ok === 0 ? 'gap' : 'growing' }));

    // mistakes: count by kind, keep one real example of each
    const m = {};
    all.forEach(i => { if (!i.ok && i.err) { const x = (m[i.err] = m[i.err] || { key: i.err, n: 0, eg: '' }); x.n++; if (!x.eg && i.eg) x.eg = i.eg; } });
    const mistakes = Object.values(m).sort((a, b) => b.n - a.n).slice(0, 4);

    const okTimes = all.filter(i => i.ok).map(i => i.ms), med = median(okTimes);
    const tables = all.filter(i => i.skill === 'ma.tables' && i.ok).map(i => i.ms);
    const notes = [];
    if (tables.length && median(tables) > 14000) notes.push('Gets multiplication facts right but works them out slowly. Quick daily recall will help every other sum.');
    if (oral) {
      const w = oral.words, l = oral.letters, acc = x => (x && x.n ? x.ok / x.n : 1);
      if (acc(l) < .8) notes.push('When reading aloud, missed these letters: ' + oral.letters.missed.join(', ') + '.');
      if (acc(w) < .8) notes.push('When reading aloud, missed these words: ' + oral.words.missed.join(', ') + '.');
      if (level >= 3 && (acc(w) < .6 || oral.flu === 'cannot')) notes.push('Can pick the right word when choosing, but cannot yet read it aloud alone. Teach reading aloud from step 3.');
      else if (level >= 4 && (oral.flu === 'parts' || oral.flu === 'slow')) notes.push('Understands what is read but reads aloud slowly. Repeated reading of one short text each day will build flow.');
      if (level <= 2 && acc(w) >= .9 && (oral.flu === 'smooth' || oral.flu === 'slow')) notes.push('Reads words aloud better than the taps suggest. Repeat steps 2 and 3 with a teacher before placing the child.');
    }
    const low = stages.map((s, i) => ({ step: from + i + 1, r: s.filter(x => x.ok).length })).filter(x => x.step < level && x.r < PASS);
    low.forEach(x => notes.push('Passed higher steps but step ' + x.step + ' (' + LC.subjects[sub].steps.en[x.step - 1] + ') still has gaps. Revise it alongside new work.'));
    return { sub, level, expected, status: status(level, expected), group: group(level), next: Math.min(top, level + 1), done: level === top, top, from, skills: list, mistakes, notes, median: med, right: all.filter(i => i.ok).length, asked: all.length, skipped: all.filter(i => i.skip).length };
  }

  function thinking(items) {
    const by = {};
    items.forEach(i => { (by[i.skill] = by[i.skill] || []).push(i.ok); });
    return Object.keys(by).map(k => ({ key: k, ok: by[k].filter(Boolean).length, n: by[k].length, state: by[k].every(Boolean) ? 'strong' : by[k].some(Boolean) ? 'growing' : 'gap' }));
  }

  const low = x => x.charAt(0).toLowerCase() + x.slice(1);
  const listEn = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

  /* The whole report for one attempt. `prev` is an earlier attempt by the same child, if any. */
  function report(a, prev) {
    const subs = LC.order.filter(s => a.stages[s] && a.stages[s].length).map(s => analyseSubject(s, a.stages[s], a.cls, a.oral && a.oral[s], a.from && a.from[s]));
    const items = Object.values(a.stages).flat(2);
    const nm = s => LC.subjects[s].en;

    // can this result be trusted?
    const rushed = items.filter(i => !i.ok && !i.skip && i.ms < RUSH_MS).length, skipped = items.filter(i => i.skip).length;
    const trust = rushed >= 4 || (items.length && rushed / items.length > .15) ? { ok: false, text: rushed + ' wrong answers were tapped in about a second, which looks like guessing. Repeat the check with a teacher sitting beside the child before deciding on a course.' }
      : items.length && skipped / items.length > .4 ? { ok: true, text: 'The child honestly said “I don’t know this yet” ' + skipped + ' times, so the steps shown are likely accurate.' }
      : { ok: true, text: 'Answer times look natural, with no sign of random tapping.' };

    const rank = subs.slice().sort((x, y) => (y.expected - y.level) - (x.expected - x.level) || x.level - y.level);
    const focus = rank.filter(s => s.status !== 'ready').slice(0, 2);
    const rem = subs.filter(s => s.status === 'remedial'), sup = subs.filter(s => s.status === 'support'), rdy = subs.filter(s => s.status === 'ready');

    let course;
    if (!subs.length) course = { kind: 'ready', title: 'No subject was checked', text: '' };
    else if (rem.length) course = { kind: 'remedial', title: 'Remedial course in ' + listEn(rem.map(s => nm(s.sub))), text: (sup.length ? 'Some extra support in ' + listEn(sup.map(s => nm(s.sub))) + '. ' : '') + (rdy.length ? listEn(rdy.map(s => nm(s.sub))) + (rdy.length > 1 ? ' are' : ' is') + ' at class level.' : '') };
    else if (sup.length) course = { kind: 'support', title: 'Regular course with support in ' + listEn(sup.map(s => nm(s.sub))), text: 'One step behind what is expected for class ' + a.cls + '. Two or three short support sessions a week should close it.' };
    else course = { kind: 'ready', title: 'Ready for the regular course', text: 'All subjects checked are at the level expected for class ' + a.cls + '.' };

    // plain-language picture of the child
    const first = a.name.trim().split(/\s+/)[0], best = subs.slice().sort((x, y) => y.level - x.level || y.right / y.asked - x.right / x.asked)[0], lines = [];
    if (best && subs.length > 1 && best.level > 0 && best !== focus[0]) lines.push(first + ' does best in ' + nm(best.sub) + ', at step ' + best.level + ' of ' + best.top + (best.status === 'ready' ? '.' : ', though class ' + a.cls + ' usually needs step ' + best.expected + '.'));
    if (focus[0]) {
      const f = focus[0], mk = f.mistakes[0] && LC.mistakes[f.mistakes[0].key];
      lines.push(nm(f.sub) + ' needs help first: the child is at step ' + f.level + ', and class ' + a.cls + ' usually needs step ' + f.expected + '.' + (mk ? ' The most common problem: ' + low(mk.en) : ''));
    }
    const ab = a.about || {}, T = LC.aboutText;
    const style = [];
    if (T.helps[ab.helps]) style.push(first + ' ' + T.helps[ab.helps] + '.');
    if (T.love[ab.love]) style.push('Use ' + T.love[ab.love] + ' in examples and word problems.');
    if (T.home[ab.home]) style.push('At home: ' + T.home[ab.home] + '.');
    const readingSubs = subs.filter(s => s.sub !== 'ma'), maths = subs.find(s => s.sub === 'ma');
    if (ab.reading === 'hard') style.push('The child says reading is hard, so begin with texts that feel easy and praise every finished page.');
    if (ab.reading === 'happy' && readingSubs.some(s => s.status === 'remedial')) style.push('The child likes reading even though it is difficult. That is a real strength to build on.');
    if (ab.maths === 'hard' && maths && maths.status === 'ready') style.push('The child says maths is hard but does well in it. Tell them so; confidence is the gap here.');
    else if (ab.maths === 'hard') style.push('The child finds maths stressful. Use real objects before written sums.');

    // four weeks, at most two subjects
    const weeks = [];
    focus.forEach(f => {
      const n = f.next, weak = f.skills.filter(s => s.state !== 'strong').map(s => LC.skills[s.key][0]);
      weeks.push({ sub: f.sub, step: n, plan: LC.plan[f.sub][n - 1], rows: [
        ['Week 1', weak.length ? 'Work on these until secure: ' + weak.slice(0, 2).map(low).join('; ') + '.' : 'Follow the daily routine and settle the child in.'],
        ['Week 2', 'Keep the daily routine. ' + (f.mistakes[0] ? 'Add this for the main mistake. ' + LC.mistakes[f.mistakes[0].key].fix : 'Add five new items each day.')],
        ['Week 3', 'Mix old and new work. ' + (f.mistakes[1] ? LC.mistakes[f.mistakes[1].key].fix : weak[2] ? 'Also practise until the child ' + low(weak[2]) + '.' : 'Let the child teach a friend what was learnt.')],
        ['Week 4', 'Test: ' + LC.plan[f.sub][n - 1].check + '.' + (n < f.top ? ' If passed, begin step ' + (n + 1) + ', ' + LC.subjects[f.sub].steps.en[n] + '.' : '')] ] });
    });

    const growth = prev ? subs.filter(s => prev.stages[s.sub] && prev.stages[s.sub].length).map(s => ({ sub: s.sub, from: levelOf(prev.stages[s.sub], prev.from && prev.from[s.sub]), to: s.level })) : [];
    const later = rank.filter(s => s.status !== 'ready').slice(2).map(s => s.sub);
    return { subs, focus, later, course, lines, style, weeks, trust, growth, think: a.stages.th && a.stages.th[0] ? thinking(a.stages.th[0]) : [], band: band(a.cls), minutes: Math.max(1, Math.round(items.reduce((t, i) => t + Math.min(i.ms, 120000), 0) / 60000)) };
  }

  LC.engine = { PASS, hash, shuffle, stepItems, mark, shouldStop, levelOf, band, startStep, where, TOP, status, group, GROUPS, analyseSubject, thinking, report, listEn };
})();
