// One-Star Reviews of Planet Earth — make.fun entry.
// Writes one original single line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `One star. Gravity works, but the weather has no refund policy, the Wi-Fi is a rumor, and the landlord (the Sun) never answers maintenance requests.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
