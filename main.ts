// SOL Tomorrow price call — writes one short call text to /output/entry.txt.
// Node 22 stdlib only; deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALL =
  "SOL closes tomorrow between $64 and $67, fading the bounce off the $62.35 sweep as the three-day slide from $72.49 to $68.76 keeps sellers in control below $70.90. " +
  "A daily close above $70.90 voids the call.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  const text = CALL.trim();
  if (text.length < 1 || text.length > 300) {
    throw new Error(`entry text must be 1-300 characters, got ${text.length}`);
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`entry text must be 1-2 sentences, got ${sentences.length}`);
  }
  if (!/[0-9]/.test(text) || !text.includes("$")) {
    throw new Error("entry text must name a concrete price level");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
