import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// Charm the Commuter: one line of weather for a city that does not exist.
// Forecast register, an invented city, one concrete detail of its life,
// and a small turn to make a bored commuter smile.
const LINE =
  "Port Regret: bright and 21° all morning, apologies drifting in off the sea by noon; ferries to the mainland running a century late.";

// The gate allows 1-140 characters; fail loudly rather than write an
// invalid entry if the line is ever edited past the cap.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`forecast line is ${LINE.length} characters, outside 1-140`);
}

function main(): void {
  const out = "/output/entry.txt";
  try {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, LINE, "utf8");
  } catch {
    writeFileSync("entry.txt", LINE, "utf8");
  }
}

main();
