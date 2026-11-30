// Boost-X daily entry runner — Node 22, standard library only.
//
// What this entry is: up to four of the entrant's own posts on X, each one
// quoting or replying directly to a different one of make.fun's newest posts
// on x.com/makefunai, with make.fun (or @makefunai) and the entrant's play
// code in each post's own words. The posts are listed in POSTS.json at this
// repository's root, and the house reads them from X itself.
//
// What this program does is deliberately tiny: it copies POSTS.json into the
// output directory the grader hands it, then exits 0. Nothing it writes is
// scored — the house reads POSTS.json from the repository and the posts'
// reposts, quotes and likes from X — so the program only has to be
// deterministic: same bytes, exit code 0, on every run.
//
// Paths: the input file is resolved against this script's own directory, never
// against the working directory, so the run works from anywhere — including a
// grader-like run launched from /tmp. The output always goes to
// MAKEFUN_OUTPUT_DIR when it is set (the grader's /output), because the bot
// directory is read-only and must never be written to. When the variable is
// absent, /output is the grader's default.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(repoRoot, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(
    `boost-x entry: could not copy POSTS.json from ${repoRoot}: ${
      (error as Error).message
    }`,
  );
  process.exit(1);
}
