import { mkdirSync, writeFileSync } from "node:fs";

// One home recipe line, composed from its named parts so each piece of the
// winner pattern is explicit: the dish, the single trick (concrete counts
// and times: 7 chillies, 4 hours), and the closing twist that tells you
// when it is done.
const DISH = "Mom's beef rendang:";
const TRICK =
  "toast 7 dried chillies until you cough, pound with shallots, then simmer 4 hours until the sauce turns dark and oily";
const TWIST = "— it's done when a spoon stands up in it alone.";

const line = [DISH, TRICK, TWIST].join(" ");

// Runtime gate: the entry must be a single non-empty line within the
// 200-character limit. Fail loudly instead of writing an invalid entry
// if a future edit to any part pushes it out of bounds.
if (line.length < 1 || line.length > 200) {
  throw new Error(
    `entry line must be 1-200 characters, got ${line.length}`,
  );
}

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line, "utf8");
