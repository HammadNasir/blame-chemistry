// Draws an episode in code and encodes it.
//   node render.js ../episodes/ep002 cues                      -> cues.json (moments for the sound effects)
//   node render.js ../episodes/ep002 sheet 0,2.5,7 [cols]      -> sheet.png  (stills to look at; SW=1080 for full size)
//   node render.js ../episodes/ep002 final                     -> reel.mp4   (needs mix.wav or mix.m4a)
const { createCanvas, GlobalFonts, Path2D } = require('@napi-rs/canvas');
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
GlobalFonts.registerFromPath(path.join(__dirname, 'fonts/Baloo2-ExtraBold.ttf'), 'Baloo 2');
GlobalFonts.registerFromPath(path.join(__dirname, 'fonts/Mukta-Bold.ttf'), 'Mukta');
const ep = path.resolve(process.argv[2]), mode = process.argv[3], W = 1080, H = 1920, FPS = 30;
const read = f => fs.readFileSync(f, 'utf8'), out = f => path.join(ep, f);
const D0 = JSON.parse(read(out('timeline.json')));
function engine() {
  const cv = createCanvas(W, H), g = cv.getContext('2d');
  const src = read(path.join(__dirname, 'lib.js')) + '\n' + read(out('scenes.js')) + '\nreturn{setup,draw,cueList:()=>typeof sounds===\'undefined\'?[]:sounds(K),starts:()=>SC.map(s=>s[0])}';
  const e = new Function('W', 'H', 'cv', 'g', 'Path2D', src)(W, H, cv, g, Path2D); e.setup(D0); e.cv = cv; e.g = g; return e;
}
const run = (args, opt) => { const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args], opt); p.done = new Promise((ok, no) => { p.on('error', no); p.on('close', c => c === 0 ? ok() : no(new Error('ffmpeg exited ' + c))); }); return p; };
(async () => {
  const e = engine();
  if (mode === 'cues') { fs.writeFileSync(out('cues.json'), JSON.stringify({ starts: e.starts(), fx: e.cueList() })); return console.log('cues.json written'); }
  if (mode === 'sheet') {
    const ts = process.argv[4].split(',').map(Number), cols = +(process.argv[5] || Math.min(5, ts.length)), w = +(process.env.SW || 432), h = Math.round(w * H / W);
    const s = createCanvas(w * cols, h * Math.ceil(ts.length / cols)), q = s.getContext('2d');
    ts.forEach((t, i) => { e.draw(t); q.drawImage(e.cv, (i % cols) * w, Math.floor(i / cols) * h, w, h); });
    fs.writeFileSync(out('sheet.png'), s.toBuffer('image/png')); return console.log('sheet.png written');
  }
  if (mode !== 'final') throw new Error('mode must be cues, sheet or final');
  const n = Math.floor(D0.total * FPS), tmp = out('tmp_reel.mp4');
  const ff = run(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-i', fs.existsSync(out('mix.wav')) ? out('mix.wav') : out('mix.m4a'), '-map', '0:v', '-map', '1:a',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { e.draw(i / FPS); const buf = Buffer.from(e.cv.data()); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 150 === 0) process.stdout.write(`${i}/${n} `); }
  ff.stdin.end(); await ff.done; fs.renameSync(tmp, out('reel.mp4')); console.log('\nreel.mp4 written, ' + D0.total + ' s');
})().catch(x => { console.error('ERROR: ' + x.message); process.exit(1); });
