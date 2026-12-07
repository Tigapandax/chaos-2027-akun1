import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027 the corner shop chalkboard says, 'Card machine down, cash only, prices from this morning' — and the queue just nods.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("empty entry");
  if (text.length > 140) throw new Error("over 140 chars");
  if (text.includes("\n")) throw new Error("not one line");
  if (!text.includes("2027")) throw new Error("must forecast 2027");
  if (!/prices|cash|card/i.test(text)) throw new Error("must trace shock to prices or credit");
}

function selfTest(): void {
  const invalid = ["", "2027 " + "x".repeat(140), "A crisis with no year named.", "2027 line one\nline two"];
  for (const bad of invalid) {
    let threw = false;
    try { validate(bad); } catch { threw = true; }
    if (!threw) throw new Error(`selfTest failed: accepted ${JSON.stringify(bad)}`);
  }
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
