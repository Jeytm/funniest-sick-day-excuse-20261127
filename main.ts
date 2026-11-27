import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 200 characters: a sick-day excuse that is half believable,
// fresh (no fever, no dog, no dead grandmother), lands its twist at the end,
// and sounds like a real person texting their boss.
const entry =
  "my neck got stuck sideways from sleeping wrong and now i can only nod yes, so i'm taking today off before i accidentally agree to anything";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
