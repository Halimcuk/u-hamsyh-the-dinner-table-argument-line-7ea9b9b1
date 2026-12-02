// The Dinner Table Argument Line
// Writes one plain-text sentence to /output/entry.txt.
//
// Candidate opinions considered while building this entry:
// 1. Ketchup on a steak ruins an expensive plate (classic, but reheated).
// 2. Well done steak is beef jerky with better marketing (funny, but a flat
//    complaint about a dish, not a fight at the table).
// 3. Pineapple on pizza (the most reheated take of all; the judge rewards
//    originality, so it loses on that criterion).
// 4. Salting food before tasting it (chosen): it attacks a habit everyone at
//    the table recognises instantly, states a flat conviction with no
//    hedging, and turns on one sharp phrase, the cook cannot be trusted.
//    Half the table nods, the other half puts the fork down.
//    The line is 93 characters and 16 words: well under the 180 character
//    cap, and brevity is one of the judge's criteria, so no padding.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "Anyone who salts their food before tasting it has already decided the cook cannot be trusted.";

// Prepare /output without ever deleting the directory itself: create it
// if missing, then remove its contents one by one.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
