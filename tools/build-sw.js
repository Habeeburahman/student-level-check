/* Writes sw.js with a list of every file and a version made from their contents.
   Run after any change:  node tools/build-sw.js */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), root = path.join(__dirname, '..');
const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const core = ['index.html', 'manifest.webmanifest', ...walk('css'), ...walk('js'), ...walk('assets/fonts'), ...walk('assets/img'), ...walk('assets/icons')], audio = walk('assets/audio');
const hash = crypto.createHash('sha1'); core.concat(audio).forEach(f => hash.update(f).update(fs.readFileSync(path.join(root, f))));
fs.writeFileSync(path.join(root, 'sw.js'), `/* Made by tools/build-sw.js. Keeps the whole site on the phone so it opens fast and works without internet. */
const V = 'level-${hash.digest('hex').slice(0, 10)}';
const CORE = ${JSON.stringify(['./'].concat(core.filter(f => f !== 'index.html')))};
const AUDIO = ${JSON.stringify(audio.map(f => f.slice(13)))};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V) await caches.delete(k); await self.clients.claim(); })()));
// recordings are fetched quietly after the page is ready, a few at a time
self.addEventListener('message', e => { if (e.data === 'audio') e.waitUntil((async () => { const c = await caches.open(V), q = AUDIO.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const u = 'assets/audio/' + q.shift(); try { if (!(await c.match(u))) await c.add(u); } catch (x) {} } })); })()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, ignoreVary: true });
    if (hit) { // audio players ask for byte ranges; Safari insists on a 206 answer
      const r = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || ''); if (!r) return hit;
      const b = await hit.arrayBuffer(), s = +r[1], t = r[2] ? Math.min(+r[2], b.byteLength - 1) : b.byteLength - 1;
      return new Response(b.slice(s, t + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + s + '-' + t + '/' + b.byteLength, 'Content-Length': String(t - s + 1), 'Accept-Ranges': 'bytes' } });
    }
    const r = await fetch(e.request); if (r.status === 200 && /\\/assets\\//.test(u.pathname)) c.put(e.request, r.clone()).catch(() => {}); return r;
  })());
});
`);
console.log('sw.js written:', core.length, 'files and', audio.length, 'recordings');
