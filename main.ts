// three-ingredient-recipe-line — entry program (Node.js 22,
// standard library only).
//
// One line: a three-ingredient home recipe that tastes expensive,
// naming the three cheap ingredients and the one small trick. The
// program holds the recipe, checks it against the competition gate
// (one line, at most 160 characters), and writes it to the grader's
// output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files. Three
// ingredients, one pan, no garnish pretending to be a fourth.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe. Instant ramen, peanut butter, and chili crisp are
// three pantry staples that cost almost nothing; the trick is
// whisking the peanut butter and chili crisp with the hot noodle
// water before tossing, which emulsifies them into a glossy sauce
// instead of clumps — that emulsion is the whole difference between
// dorm food and a dan dan bowl a restaurant charges $19 for.
const LINE =
  'Instant ramen, peanut butter, chili crisp: whisk the last two with hot noodle water into a glossy sauce, toss, rest 60 seconds — tastes like a $19 dan dan bowl.';

const MAX_LENGTH = 160;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

// Validate before writing: a line outside the gate fails loudly here
// instead of shipping a broken entry to the judge.
if (LINE.length === 0 || LINE.length > MAX_LENGTH) {
  throw new Error(`line must be 1-${MAX_LENGTH} characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('recipe must be a single line');
}
// Exactly the three ingredients, and the emulsion trick that makes
// them taste expensive. A fourth ingredient sneaking in, or the
// trick dropping out, breaks the entry's whole promise.
for (const phrase of [
  'Instant ramen',
  'peanut butter',
  'chili crisp',
  'hot noodle water',
]) {
  if (!LINE.includes(phrase)) {
    throw new Error(`recipe must keep its ingredient/trick: "${phrase}"`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters to ${dest}`);
