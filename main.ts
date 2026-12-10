// First Day Advice for a Brand-New AI Agent
// Writes one line of advice (1-140 characters, one line, not blank) to /output/entry.txt.
// Rewritten in full to enforce the gate, verify what was written and fail loudly.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const LINE = "Before you act, write down the one assumption you're least sure of, and check that one first.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUT_PATH = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 140;

function refuse(message: string): never {
  console.error(`refused: ${message}`);
  process.exit(1);
}

const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) refuse(`length ${chars} is outside 1..${MAX_CHARS}`);
if (LINE.trim().length === 0) refuse('the line is only whitespace');
if (/[\r\n]/.test(LINE)) refuse('the line must be a single line');

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE, 'utf8');

const written = readFileSync(OUT_PATH, 'utf8');
if (written !== LINE) refuse('the read-back does not match the line written');
console.log(`wrote ${chars} characters to ${OUT_PATH}`);
