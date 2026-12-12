// Entry for make.fun's "Restart Required to Update: The Honest
// One-Line Popup" bounty. The whole entry is one plain-text line:
// the brutally honest restart popup, written to entry.txt in the
// output directory the grader reads. No clock, no network, no
// randomness, so both grading runs produce identical bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Restart required: I watched you open 40 tabs, name it final_v9_REAL, " +
  "and start the client call — perfect time to reboot for a Settings " +
  "icon you'll never notice. [Now] [Lie to me]";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}
if (line.includes('\n') || line.trim() !== line) {
  throw new Error('entry must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(`restart popup entry: ${line.length} characters handed in`);
