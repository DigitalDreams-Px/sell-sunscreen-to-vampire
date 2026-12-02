import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire: frame the sun as the
// one threat four centuries of cunning never solved, and SPF 50 as
// the cheap fix that buys daylight back.
// Pitch is a single 136-character line: short enough to read aloud in
// one breath, with the product (SPF 50) landing as the punchline.
const line =
  "You survived stakes, garlic, and holy water for 400 years — don't let a sunny Tuesday finish the job. SPF 50: daylight, minus the dying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
