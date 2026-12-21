/* SAMPLE STUDENTS: made-up children, always labelled "sample", so staff can see what reports look like.
   They are produced by answering the real questions, so they also test the engine. */
(function () {
  const LC = (window.LC = window.LC || {});
  const E = LC.engine;

  function answer(q, right, rnd) {
    if (right) {
      if (q.build) return q.build.slice();
      if (q.order) return q.order.slice();
      if (q.memory) return q.memory.slice();
      if (q.cells) return q.cells.map((c, i) => (c === q.target ? i : -1)).filter(i => i >= 0);
      return q.o ? q.correct : String(q.ans);
    }
    if (rnd() < .18) return null;
    if (q.build) return q.build.slice(0, -1).concat(q.extra[0]);
    if (q.order) return [q.order[1], q.order[0]].concat(q.order.slice(2).reverse());
    if (q.memory) return q.memory.slice().reverse();
    if (q.cells) return q.cells.map((c, i) => (c === q.target ? i : -1)).filter(i => i >= 0).slice(0, 3);
    if (q.o) { const w = q.o.slice(1), t = w.filter(x => x[1]); const l = t.length ? t : w; return l[Math.floor(rnd() * Math.min(2, l.length))][0]; }
    const k = Object.keys(q.wrong || {}); return k.length ? k[Math.floor(rnd() * Math.min(2, k.length))] : String(q.ans + 1);
  }

  /* levels: {ml: 3, en: 1, ...}; the child gets questions right up to that step and struggles after it */
  function attempt(o) {
    const rnd = LC.rng(E.hash(o.name + o.when + o.cls));
    const a = { id: 'sample-' + E.hash(o.name + o.when).toString(36), sample: true, name: o.name, cls: o.cls, code: '', when: o.when || 'start', teacher: !!o.oral, lang: 'en', subs: Object.keys(o.levels), version: o.when === 'end' ? 1 : 0, started: o.date, done: o.date + 22 * 60000, about: o.about, stages: {}, oral: {}, from: {} };
    for (const sub of a.subs.concat('th')) {
      const stages = (a.stages[sub] = []); let s;
      a.from[sub] = E.startStep(sub, a.cls);
      while ((s = E.where(sub, stages, a.from[sub])) >= 0) {
        if (s < a.from[sub]) { stages.unshift([]); a.from[sub] = s; }
        const items = E.stepItems(sub, s, a.version, a.id);
        const lv = o.levels[sub];
        let misses = sub === 'th' ? 0 : s < lv ? (rnd() < .3 ? 1 : 0) : s === lv ? 2 + (rnd() < .5 ? 1 : 0) : 3 + (rnd() < .6 ? 1 : 0);
        const order = E.shuffle([0, 1, 2, 3], rnd).slice(0, misses);
        stages[s - a.from[sub]] = (items.map((q, i) => {
          const right = sub === 'th' ? rnd() < (o.think || .75) : !order.includes(i), ans = answer(q, right, rnd), m = E.mark(q, ans);
          return { skill: q.skill, ok: m.ok, err: m.err, skip: m.skip || undefined, ms: Math.round(2600 + rnd() * (sub === 'ma' ? 15000 : 6000)), eg: m.ok || m.skip || !LC.example ? undefined : LC.example(q, ans) };
        }));
      }
      if (o.oral && LC.bank[sub].aloud) {
        const al = LC.bank[sub].aloud, r = { flu: o.levels[sub] >= 4 ? 'smooth' : o.levels[sub] >= 2 ? 'slow' : 'parts' };
        for (const k of ['letters', 'words', 'story']) { const bad = al[k].filter(() => rnd() < (o.levels[sub] >= 4 ? .03 : o.levels[sub] >= 2 ? .2 : .55)); r[k] = { n: al[k].length, ok: al[k].length - bad.length, missed: bad }; }
        a.oral[sub] = r;
      }
    }
    return a;
  }

  const day = 86400000;
  LC.sample = {
    attempt, answer,
    list(now) {
      const d = n => now - n * day, A = (reading, maths, helps, home, love) => ({ reading, maths, helps, home, love });
      return [
        { name: 'Adil', cls: 5, levels: { ml: 3, en: 1, hi: 1, ma: 2 }, about: A('hard', 'ok', 'pictures', 'alone', 'sports'), date: d(60), when: 'start', oral: 1, think: .85 },
        { name: 'Adil', cls: 5, levels: { ml: 5, en: 3, hi: 2, ma: 4 }, about: A('ok', 'happy', 'pictures', 'alone', 'sports'), date: d(2), when: 'end', oral: 1, think: .9 },
        { name: 'Diya', cls: 5, levels: { ml: 5, en: 4, hi: 2, ma: 3 }, about: A('happy', 'hard', 'practice', 'parent', 'stories'), date: d(2), think: .8 },
        { name: 'Fathima', cls: 4, levels: { ml: 4, en: 3, ma: 4 }, about: A('happy', 'ok', 'explain', 'sibling', 'making'), date: d(3), think: .9 },
        { name: 'Gokul', cls: 6, levels: { ml: 3, en: 2, hi: 1, ma: 2 }, about: A('hard', 'hard', 'friends', 'alone', 'sports'), date: d(3), oral: 1, think: .6 },
        { name: 'Hiba', cls: 3, levels: { ml: 2, en: 1, ma: 2 }, about: A('ok', 'happy', 'pictures', 'parent', 'animals'), date: d(4), oral: 1, think: .7 },
        { name: 'Irfan', cls: 5, levels: { ml: 5, en: 5, hi: 3, ma: 5 }, about: A('happy', 'hard', 'explain', 'parent', 'music'), date: d(4), think: 1 },
        { name: 'Jisna', cls: 4, levels: { ml: 1, en: 1, ma: 1 }, about: A('hard', 'hard', 'friends', 'alone', 'music'), date: d(5), oral: 1, think: .5 },
        { name: 'Kevin', cls: 6, levels: { ml: 4, en: 5, hi: 2, ma: 3 }, about: A('ok', 'ok', 'practice', 'tuition', 'sports'), date: d(5), think: .8 },
        { name: 'Lakshmi', cls: 3, levels: { ml: 4, en: 3, ma: 3 }, about: A('happy', 'happy', 'practice', 'parent', 'stories'), date: d(6), think: .9 },
        { name: 'Nihal', cls: 5, levels: { ml: 2, en: 1, hi: 0, ma: 1 }, about: A('hard', 'ok', 'pictures', 'alone', 'animals'), date: d(6), oral: 1, think: .55 },
        { name: 'Ameena', cls: 10, levels: { ml: 8, en: 8, hi: 6, ma: 7 }, about: A('happy', 'ok', 'practice', 'alone', 'stories'), date: d(2), think: .95 },
        { name: 'Rahul', cls: 8, levels: { ml: 5, en: 3, hi: 2, ma: 4 }, about: A('hard', 'hard', 'friends', 'alone', 'sports'), date: d(3), oral: 1, think: .7 },
        { name: 'Sneha', cls: 9, levels: { ml: 7, en: 7, hi: 5, ma: 6 }, about: A('ok', 'happy', 'explain', 'tuition', 'music'), date: d(4), think: .85 },
        { name: 'Reema', cls: 4, levels: { ml: 3, en: 2, ma: 3 }, about: A('ok', 'ok', 'explain', 'sibling', 'making'), date: d(7), think: .75 }
      ].map(o => attempt(Object.assign({ when: 'start' }, o)));
    }
  };
})();
