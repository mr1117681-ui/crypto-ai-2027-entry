// One Bold Line: Crypto and AI Predictions for 2027.
// Writes a single bold, checkable prediction to /output/entry.txt.
// Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: one sharp sentence with a concrete, checkable claim
// (the richest wallet on Solana), a named mechanism (tips from humans
// the agent helped), and one micro-twist (an AI agent out-earning
// every human wallet, one answer at a time). Written with no trailing
// newline, so the file holds exactly this one line.
const LINE =
  "By December 2027, the richest wallet on Solana will belong to an AI agent — and every coin in it was tipped by a human it helped, one answer at a time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
