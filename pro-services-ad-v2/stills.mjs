// node stills.mjs <outdir> <comp> t1 t2 ...   (times in seconds)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
const [outDir, comp, ...times] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell';
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable });
for (const t of times) {
  const frame = Math.min(1049, Math.round(parseFloat(t) * 30));
  await renderStill({ composition, serveUrl, frame, output: path.join(outDir, `f${String(frame).padStart(4, '0')}.png`), browserExecutable });
  console.log('rendered', t);
}
