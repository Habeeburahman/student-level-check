"""Records every spoken text as a small mp3 in assets/audio.
Run again after you change questions:  python tools/build_audio.py
Needs: pip install edge-tts, and ffmpeg and node on the PATH."""
import asyncio, json, os, subprocess, sys, tempfile
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'audio')
VOICE = {'en': 'en-IN-NeerjaNeural', 'ml': 'ml-IN-SobhanaNeural', 'hi': 'hi-IN-SwaraNeural'}
items = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'list-audio.js')], capture_output=True, check=True).stdout.decode('utf8'))
os.makedirs(OUT, exist_ok=True)
keep = {i['id'] + '.mp3' for i in items}
for f in os.listdir(OUT):
    if f not in keep: os.remove(os.path.join(OUT, f))
todo = [i for i in items if not os.path.exists(os.path.join(OUT, i['id'] + '.mp3'))]
print(len(items), 'clips,', len(todo), 'to record', flush=True)
sem = asyncio.Semaphore(6); bad = []
async def one(i):
    async with sem:
        raw = os.path.join(tempfile.gettempdir(), 'level_' + i['id'] + '.mp3')
        short = len(i['text']) < 12
        for t in range(4):
            try:
                await edge_tts.Communicate(i['text'], VOICE[i['lang']], rate='-18%' if short else '-8%').save(raw)
                if os.path.getsize(raw) > 800: break
            except Exception as e:
                if t == 3: bad.append((i['lang'], i['text'], str(e)[:80])); return
                await asyncio.sleep(1.5 * (t + 1))
        r = await asyncio.to_thread(subprocess.run, ['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af',
            'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-2',
            '-ar', '24000', '-ac', '1', '-b:a', '32k', os.path.join(OUT, i['id'] + '.mp3')], capture_output=True)
        if r.returncode: bad.append((i['lang'], i['text'], r.stderr.decode()[:80]))
        os.remove(raw)
async def main(): await asyncio.gather(*[one(i) for i in todo])
asyncio.run(main())
fs = [os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)]
print('done:', len(fs), 'files', round(sum(fs) / 1e6, 2), 'MB, smallest', min(fs)); [print('FAILED', b) for b in bad]
sys.exit(bool(bad))
