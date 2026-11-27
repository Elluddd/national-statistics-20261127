// Statistik Indonesia — entry make.fun "Make the best national statistics site".
// main.ts (Node 22, tanpa dependensi): menyalin app/ + screenshots/ ke direktori
// output (MAKEFUN_OUTPUT_DIR bila diset) dan menulis dossier.json di sana
// via buildDossier dari ./vendor/makefun-frontend.ts. File ini HANYA menyalin —
// isi app/ ditulis tangan di sesi ini dan tidak digenerate di sini.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail-fast: tanpa app/ atau screenshots/ tidak ada yang bisa diserahkan.
if (!existsSync(join(here, 'app'))) throw new Error('app/ tidak ditemukan di ' + here);
if (!existsSync(join(here, 'screenshots'))) throw new Error('screenshots/ tidak ditemukan di ' + here);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 3, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`Statistik Indonesia: app/ + screenshots/ disalin ke ${out}, dossier.json ditulis.`);
