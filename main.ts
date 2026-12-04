import { writeFileSync, mkdirSync } from "node:fs";

// One Emoji for Your Wallet Today — wallet on 0% battery.
// Exactly one single emoji, no words, no newline: the gate requires
// 1–280 characters of UTF-8 text, and the judge wants one emoji only.
const EMOJI = "\u{1FAAB}";

if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
