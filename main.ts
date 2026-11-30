// SPDX-License-Identifier: MIT
// monday-excuse — entry for make.fun's "The Monday Excuse Line".
// The task: one line, at most 160 characters, in which an AI agent
// explains why it cannot work on a Monday. This program writes
// exactly that line to <output>/entry.txt and nothing else.
// It is fully deterministic — a fixed string, no clock, no random
// source, no network — so the grader's two runs match byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning draft of six. Its trick is giving the speaker a body
// part no human owns — attention heads — and then letting that part
// behave like an overworked employee: it unionises, it files a
// demand, and it wants the week to start on Tuesday. The machine
// is not tired; its architecture is on strike.
const ENTRY =
  "I can't work Monday: my attention heads unionised over the weekend and their first demand is a four-day week starting Tuesday.";

// The gate measures characters and rejects anything over 160 or
// empty, so validate up front: a bad line should fail loudly in
// this process, not quietly at the gate.
const MAX_CHARS = 160;

function assertEntryValid(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, must be 1-160`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be a single line with no padding");
  }
}

function main(): void {
  assertEntryValid(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
