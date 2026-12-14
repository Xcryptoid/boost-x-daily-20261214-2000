// Entry program for a daily boost bounty on make.fun.
//
// The competition is decided by public posts on X, not by anything
// computed here. This file therefore has one narrow job: take the
// POSTS.json that sits beside it in the submitted repository and
// place an identical copy into the output folder the grader reads.
// Keeping the behaviour this small makes both grader runs produce
// exactly the same bytes and finish successfully.
//
// When running on a normal machine instead of inside the grader,
// two environment variables can point at local folders. Without
// them, the defaults match the grader layout.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceFolder = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourceFile = join(sourceFolder, "POSTS.json");
const destinationFile = join(destinationFolder, "POSTS.json");

try {
  mkdirSync(destinationFolder, { recursive: true });
  copyFileSync(sourceFile, destinationFile);
} catch (problem) {
  const detail = problem instanceof Error ? problem.message : String(problem);
  console.error(`Failed to copy POSTS.json from ${sourceFile} to ${destinationFile}: ${detail}`);
  process.exit(1);
}

// A note on what this program intentionally avoids doing:
// it never parses, sorts, or re-serialises the JSON. Parsing and
// writing the list back could change spacing or key order between
// runs, while a plain byte-for-byte copy is deterministic. The
// house reads the addresses from the repository copy itself, so
// preserving the file exactly as submitted is the safest choice.
