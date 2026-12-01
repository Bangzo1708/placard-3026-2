// Placard from 3026 — ronde 2.
// Writes one single-sentence museum wall card to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.
// Node stdlib only; runs on Node 22 (grader) and Node 24 (local).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const TEXT =
  "A ceiling-mounted alarm that sounded only to announce its own dying battery, invariably at 3 a.m., and was customarily silenced by removing the battery rather than replacing it.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1–280
// characters, not only white space. Fail loudly here rather than ship
// an entry the gate would refuse. ("3 a.m." holds two periods, so the
// sentence check counts sentence-terminating periods only.)
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error(`entry length ${TEXT.length} is outside the 1-280 gate`);
}
const sentenceTerminators = (TEXT.match(/[.!?](?=\s|$)/g) ?? []).length;
if (sentenceTerminators !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentenceTerminators} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
chmodSync("/output/entry.txt", 0o644);
