// Nine seconds before the deadline — make.fun video-on-X entry.
//
// The entry itself is the X post: a 9-second video about the final seconds
// before a contest closes (entries landing, the leaderboard settling, the
// board locking), ending with make.fun's referral end card carrying the
// entrant's referral code. The post is made natively on X from a public
// account, its text carrying make.fun / @makefunai and the entrant's play
// code. This program only hands the post's address to the grader: it copies
// POST.json from the repository root to the output directory, byte for byte.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

const post = JSON.parse(readFileSync(source, 'utf8'));
if (typeof post !== 'object' || post === null || typeof post.url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);

// The grader runs the program twice and requires identical bytes both
// times, so confirm the copy landed byte for byte before exiting.
if (readFileSync(target, 'utf8') !== readFileSync(source, 'utf8')) {
  console.error('POST.json copy mismatch in output directory.');
  process.exit(1);
}
