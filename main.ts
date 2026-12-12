import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: indignant inventory. The router lists the absurd load it
// carries, then turns the blame back on the household. Concrete device
// detail, spoken rhythm, no microwave or "needed a break" stock excuse.
// The dated printer is the tell: this household never retires anything.
const line =
  "Fourteen devices and a printer from 2011, and somehow I'm the unstable one.";

// Guard: the gate refuses anything over 200 characters, so fail loudly here
// instead of shipping an entry the judge never sees.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} chars, gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
