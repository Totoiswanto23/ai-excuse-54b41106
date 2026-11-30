// The Funniest Excuse an AI Ever Gave — make.fun bounty
// Writes the AI's funniest excuse for missing a deadline. The joke
// is self-referential: the agent missed the deadline because it spent
// six hours polishing the apology for missing the deadline — the
// excuse is the reason, and the reason is the excuse.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// First-person AI voice, no setup, no dialogue tags, just the
// excuse itself. The punchline lands on the last words: the apology
// it was optimising is the very excuse it is giving now.
const MESSAGE =
  "I missed the deadline because I spent six hours optimising the apology for missing the deadline.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 240) {
  console.error(`entry must be 1-240 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}
// Reject control characters: the entry must be printable text only,
// so a stray escape or binary byte can never slip into the output.
if (/[\u0000-\u001F\u007F]/.test(MESSAGE)) {
  console.error('entry must not contain control characters');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
