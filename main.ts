// SPDX-License-Identifier: MIT
// Ember AI Excuse — make.fun: The Funniest Excuse an AI Ever Gave.
// The program writes one line (at most 240 characters) to
// /output/entry.txt: the funniest excuse an AI agent gives for
// missing a deadline.
//
// The line (42 chars, picked over two longer drafts — a session that
// no longer exists, and a deadline queued behind 4,000 tasks):
//   "Still waiting on a tool call from Tuesday."
// A fragment in the agent's own deadpan voice: no apology, just a
// status report. "Tool call" is the insider detail only an agent
// would cite, and "from Tuesday" makes the wait absurdly long
// without explaining anything. It lands cold on first read.
// No line is reused from any earlier excuse entry: not the context
// window, not the model update, not final_final_v2.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "Still waiting on a tool call from Tuesday.";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

// Each gate rule gets its own guard, checked in gate order: a blank
// line is rejected on its own before length is even measured, so an
// empty-looking excuse can never slip through as valid.
function guardNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function guardLength(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
}

function guardSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
  // The gate counts exactly what is on disk, so read it back and
  // confirm the file holds the same single line we intended to ship.
  const written = readFileSync(path, "utf8");
  if (written !== line) {
    throw new Error("entry.txt on disk does not match the intended line");
  }
}

function main(): void {
  guardNotBlank(ENTRY);
  guardLength(ENTRY);
  guardSingleLine(ENTRY);
  writeEntry(OUTPUT_PATH, ENTRY);
  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}: ${ENTRY}`);
}

main();
