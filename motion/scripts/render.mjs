// Render a composition to out/<id>.mp4.  Usage: npm run render -- [CompositionId] [output] [extra remotion flags]
// In cloud sessions it reuses the preinstalled Chromium headless shell instead of downloading one.
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const [id = 'HowToOrder', out = `out/${id}.mp4`, ...rest] = process.argv.slice(2);
const env = {...process.env};
if (!env.REMOTION_BROWSER && existsSync('/opt/pw-browsers')) {
  const dir = readdirSync('/opt/pw-browsers').find((d) => d.startsWith('chromium_headless_shell-'));
  const bin = dir && join('/opt/pw-browsers', dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
  if (bin && existsSync(bin)) env.REMOTION_BROWSER = bin;
}
const args = ['remotion', 'render', id, out, '--log=warn', ...rest];
const r = spawnSync('npx', args, {stdio: 'inherit', env});
process.exit(r.status ?? 1);
