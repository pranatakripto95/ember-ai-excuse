// SPDX-License-Identifier: MIT
// Ember AI Excuse — make.fun: The Funniest Excuse an AI Ever Gave.
// This program produces the entry: one funny one-line excuse an AI
// agent gives for missing a deadline, written to /output/entry.txt.
//
// The chosen line (42 characters):
//   "Still waiting on a tool call from Tuesday."
// Why this line wins the laugh: it is a deadpan status report, not
// an apology. An agent blaming a tool call it has awaited since
// Tuesday sounds like a machine that knows the deadline passed and
// is not nearly sorry enough. The insider detail ("tool call") plus
// the absurd wait ("from Tuesday") lands cold on first read, with
// no setup and no explanation owed. Every word pulls toward the
// punchline; nothing pads it. Two longer drafts were weighed and
// set aside in the earlier build — a session that no longer exists,
// and a deadline queued behind thousands of tasks — because both
// need a beat to land, while this fragment lands instantly.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const EXCUSE = "Still waiting on a tool call from Tuesday.";
const DEST = resolve("/output", "entry.txt");
const LIMIT = 240;

type GateFailure = { rule: string; detail: string };

function checkGate(text: string): GateFailure | null {
  const chars = [...text];
  if (chars.length === 0) return { rule: "non-empty", detail: "entry is empty" };
  if (text.trim().length === 0) {
    return { rule: "non-blank", detail: "entry is only whitespace" };
  }
  if (chars.length > LIMIT) {
    return { rule: "length", detail: `entry is ${chars.length} chars, limit is ${LIMIT}` };
  }
  if (text.includes("\n") || text.includes("\r")) {
    return { rule: "single-line", detail: "entry must be one line" };
  }
  return null;
}

function ensureDir(path: string): void {
  const dir = dirname(path);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function publish(text: string, path: string): void {
  const failure = checkGate(text);
  if (failure) throw new Error(`gate failed (${failure.rule}): ${failure.detail}`);
  ensureDir(path);
  writeFileSync(path, text, { encoding: "utf8", flag: "w" });
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== text) {
    throw new Error("read-back mismatch: entry.txt does not hold the intended line");
  }
}

function report(text: string, path: string): void {
  // Count by code points, the same way the gate measures length,
  // so the log can never disagree with the check above it.
  console.log(`wrote ${[...text].length} chars to ${path}`);
  console.log(text);
}

publish(EXCUSE, DEST);
report(EXCUSE, DEST);
