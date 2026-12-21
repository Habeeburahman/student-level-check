/* Prints every text the site speaks, as JSON. Used by build_audio.py */
global.window = {};
for (const f of ['config', 'strings', 'bank', 'plans', 'upper', 'engine']) require('../js/' + f + '.js');
const LC = window.LC, out = new Map();
const add = (lang, text) => out.set(LC.engine.hash(lang + ':' + text).toString(36), { lang, text });
const addSay = (sub, s) => { if (!s) return; if (typeof s === 'string') add(sub === 'ma' || sub === 'th' ? 'en' : sub, s); else for (const l in s) add(l, s[l]); };
for (const k in LC.prompts) for (const l of ['en', 'ml']) add(l, LC.prompts[k][l]);
for (const a of LC.about) for (const l of ['en', 'ml']) { add(l, a.q[l]); for (const o of a.o) add(l, o[l === 'ml' ? 2 : 1]); }
for (const l of ['en', 'ml']) { add(l, LC.ui.aboutIntro[l]); add(l, LC.ui.stopText[l]); add(l, LC.ui.niceWork[l]); }
for (const sub in LC.bank) for (const st of LC.bank[sub].steps) {
  if (st.story) { for (const s of st.story) for (const q of s.qs) addSay(sub, q.q); continue; }
  for (const sl of st.slots) for (const v of sl.v || []) { addSay(sub, v.say); addSay(sub, v.q); }
}
process.stdout.write(JSON.stringify([...out].map(([id, v]) => ({ id, ...v }))));
