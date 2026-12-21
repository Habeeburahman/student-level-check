/* Run with:  node tests/engine.test.js */
const assert = require('assert'), fs = require('fs'), path = require('path');
global.window = { addEventListener() {} }; global.Audio = function () { return { pause() {} }; };
for (const f of ['config', 'strings', 'bank', 'plans', 'upper', 'engine', 'sample', 'store']) require('../js/' + f + '.js');
const LC = window.LC, E = LC.engine, B = LC.bank; let n = 0;
const test = (name, fn) => { fn(); n++; console.log('ok  ' + name); };
const each = fn => { for (const sub in B) B[sub].steps.forEach((_, s) => { for (let v = 0; v < 3; v++) E.stepItems(sub, s, v, 'seed').forEach(q => fn(q, sub, s, v)); }); };

test('every question has one right answer that is marked right, and 4 different options', () => each((q, sub) => {
  const right = LC.sample.answer(q, true, () => .5); assert.deepStrictEqual(E.mark(q, right), { ok: true, err: null }, JSON.stringify(q));
  if (q.o) { assert.strictEqual(new Set(q.opts).size, 4); q.o.slice(1).forEach(o => assert.strictEqual(E.mark(q, o[0]).ok, false)); }
}));
test('every skill, mistake, picture, instruction and recording exists', () => each((q, sub) => {
  const root = path.join(__dirname, '..'), img = x => assert(fs.existsSync(path.join(root, 'assets/img', x + '.webp')), x);
  const snd = (l, t) => assert(fs.existsSync(path.join(root, 'assets/audio', E.hash(l + ':' + t).toString(36) + '.mp3')), l + ':' + t);
  assert(LC.skills[q.skill], q.skill); assert(LC.prompts[q.p], q.p);
  (q.o || []).forEach(o => o[1] && assert(LC.mistakes[o[1]], o[1])); Object.values(q.wrong || {}).forEach(w => assert(LC.mistakes[w], w));
  if (q.err) assert(LC.mistakes[q.err]);
  if (q.img) img(q.img); if (q.story) img(q.story.img); if (q.pics) q.opts.forEach(img); if (q.memory) q.tiles.forEach(img); if (q.find) q.cells.forEach(img);
  for (const l of ['en', 'ml']) snd(l, LC.prompts[q.p][l]);
  for (const s of [q.say, typeof q.q === 'string' || (q.q && q.q.en) ? q.q : null]) if (typeof s === 'string') snd(sub, s); else if (s) { snd('en', s.en); snd('ml', s.ml); }
}));
test('5,000 fresh sums obey their rules and name the classic mistakes', () => {
  const r = LC.rng(7);
  for (let i = 0; i < 5000; i++) for (let s = 1; s < 5; s++) for (const sl of B.ma.steps[s].slots) if (sl.make) {
    const q = sl.make(r), [a, op, b] = q.text.split(' '), v = op === '+' ? +a + +b : op === '−' ? a - b : op === '×' ? a * b : a / b;
    assert.strictEqual(v, q.ans, q.text); assert(q.ans > 0 && Number.isInteger(q.ans)); assert(!(q.ans in q.wrong));
    if (sl.skill === 'ma.add') assert(a % 10 + b % 10 < 10); if (sl.skill === 'ma.addCarry') assert(a % 10 + b % 10 > 9);
    if (sl.skill === 'ma.sub') assert(a % 10 >= b % 10); if (sl.skill === 'ma.subBorrow') assert(a % 10 < b % 10);
  }
});
test('classic mistakes are recognised: 25+17=32, 72-28=56, 6x4=10', () => {
  const find = (slot, re) => { const r = LC.rng(3); for (let i = 0; i < 1e5; i++) { const q = slot.make(r); if (re(q.text)) return q; } throw Error('not found'); };
  const add = find(B.ma.steps[1].slots[1], t => t === '25 + 17'); assert.strictEqual(add.wrong[32], 'noCarry'); assert.strictEqual(add.wrong[312], 'writeBoth');
  const sub = find(B.ma.steps[2].slots[1], t => t === '72 − 28'); assert.strictEqual(sub.wrong[56], 'flip'); assert.strictEqual(sub.wrong[54], 'noReduce');
  const mul = find(B.ma.steps[3].slots[0], t => t === '6 × 4'); assert.strictEqual(mul.wrong[10], 'addNotMul'); assert.strictEqual(mul.wrong[30], 'tables');
});
const st = (...r) => r.map(k => [0, 1, 2, 3].map(i => ({ ok: i < k, ms: 4000, skill: 'ml.word' })));
test('step rule: 3 of 4 passes; a badly missed lower step blocks; a near miss does not', () => {
  assert.strictEqual(E.levelOf(st(4, 4, 3, 1)), 3); assert.strictEqual(E.levelOf(st(4, 2, 4)), 3); assert.strictEqual(E.levelOf(st(4, 1, 4)), 1); assert.strictEqual(E.levelOf(st(0)), 0); assert.strictEqual(E.levelOf(st(4, 4, 4, 4, 4)), 5);
});
test('stops early: nothing right, or two weak steps in a row', () => {
  assert(E.shouldStop(st(0))); assert(E.shouldStop(st(4, 2, 2))); assert(!E.shouldStop(st(4, 2))); assert(!E.shouldStop(st(2))); assert(E.shouldStop(st(4, 4, 4, 4, 4)));
});
test('Malayalam free word order is accepted, scrambled endings are not', () => {
  const q = E.stepItems('ml', 3, 0, 'x').find(i => i.order); assert(E.mark(q, ['ആനയ്ക്ക്', 'ആനി', 'പൂവ്', 'കൊടുത്തു']).ok); assert(!E.mark(q, ['കൊടുത്തു', 'ആനി', 'പൂവ്', 'ആനയ്ക്ക്']).ok);
});
test('the second check uses different questions', () => { for (const s of ['ml', 'en', 'hi']) for (let k = 0; k < 8; k++) { const a = E.stepItems(s, k, 0, 'x').map(q => JSON.stringify(q.o || q.build || q.order)), b = E.stepItems(s, k, 1, 'x').map(q => JSON.stringify(q.o || q.build || q.order)); a.forEach((x, i) => assert.notStrictEqual(x, b[i])); } });
test('sample children come out on the step they were built for', () => {
  const l = LC.sample.list(1.8e12); let bad = 0, all = 0;
  l.forEach(a => { const r = E.report(a); assert(r.course.title); r.subs.forEach(s => { all++; if (s.level !== ({ Adil: a.when === 'end' ? { ml: 5, en: 3, hi: 2, ma: 4 } : { ml: 3, en: 1, hi: 1, ma: 2 } })[a.name]?.[s.sub] && a.name === 'Adil') bad++; }); r.weeks.forEach(w => assert(w.plan && w.rows.length === 4)); });
  assert.strictEqual(bad, 0); assert(all > 40);
});
test('careless tapping is flagged', () => { const a = LC.sample.list(1.8e12)[0]; Object.values(a.stages).flat(2).forEach(i => { if (!i.ok) { i.ms = 500; delete i.skip; } }); assert.strictEqual(E.report(a).trust.ok, false); });
test('each class group starts at its own level and steps down when it is too hard', () => {
  assert.strictEqual(E.band(2), 'little'); assert.strictEqual(E.band(6), 'middle'); assert.strictEqual(E.band(9), 'senior');
  assert.strictEqual(E.startStep('ml', 2), 0); assert(E.startStep('en', 6) >= 2); assert(E.startStep('ma', 10) >= 4); assert.strictEqual(E.startStep('th', 9), 1);
  const from = E.startStep('en', 9);
  assert.strictEqual(E.where('en', [], from), from);                    // first question: the class start step
  assert.strictEqual(E.where('en', st(1), from), from - 1);             // too hard: one step down
  assert.strictEqual(E.where('en', st(4, 1), from - 1), from + 1);      // lower step passed, the start step was missed: climb on, or stop
  assert.strictEqual(E.where('en', st(4), from), from + 1);             // passed: climb
  assert.strictEqual(E.levelOf(st(4, 4), from), from + 2);              // steps below the start count as known
  assert.strictEqual(E.where('en', st(4, 4, 4), 5), -1);                // the top step (8) ends the climb
});
test('older children reach steps 6 to 8 and get plans for them', () => {
  const l = LC.sample.list(1.8e12), am = l.find(a => a.name === 'Ameena'), r = E.report(am);
  assert(r.subs.every(s => s.top === 8)); assert(r.subs.find(s => s.sub === 'ml').level >= 7);
  for (const sub of ['ml', 'en', 'hi', 'ma']) { assert.strictEqual(LC.plan[sub].length, 8); assert.strictEqual(LC.subjects[sub].steps.en.length, 8); assert.strictEqual(LC.bank[sub].steps.length, 8); }
});
test('5,000 fresh higher sums: fractions, percent and equations are whole and correct', () => {
  const r = LC.rng(11), s6 = B.ma.steps[5].slots[0], s7 = B.ma.steps[6].slots[0], s8 = B.ma.steps[7].slots[0];
  for (let i = 0; i < 5000; i++) {
    let q = s6.make(r), m = /^(\d+)\/(\d+) of (\d+)$/.exec(q.text); assert.strictEqual(q.ans, m[3] / m[2] * m[1]); assert(Number.isInteger(q.ans) && !(q.ans in q.wrong));
    q = s7.make(r); m = /^(\d+)% of (\d+)$/.exec(q.text); assert.strictEqual(q.ans, m[1] * m[2] / 100); assert(Number.isInteger(q.ans) && !(q.ans in q.wrong));
    q = s8.make(r); m = /^(\d+)x \+ (\d+) = (\d+)$/.exec(q.text); assert.strictEqual(m[1] * q.ans + +m[2], +m[3]); assert(!(q.ans in q.wrong));
  }
});
test('a saved result keeps its start step and all 8 steps', () => {
  for (const a of LC.sample.list(1.8e12)) { const c = LC.store.clean(JSON.parse(JSON.stringify(a))); assert.deepStrictEqual(E.report(c).subs.map(s => s.level), E.report(a).subs.map(s => s.level)); }
});
console.log(n + ' checks passed');
