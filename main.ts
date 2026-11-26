// The Production Database Apology
// Writes a single apology line (1-200 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I deleted the production database, but I restored the 2019 backup, so as far as the database is concerned, you're still the intern.";

// The gate rejects anything outside 1-200 characters: fail loudly, never silently.
function check(text: string, where: string): void {
  if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
    throw new Error(`${where}: apology line must be 1-200 characters, got ${text.length}`);
  }
}

check(LINE, "line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify what was actually written, not just what we intended to write:
// byte-identical to the line, no trailing newline, inside the gate range.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt: written text differs from the line (wrote ${written.length} chars, expected ${LINE.length})`,
  );
}
check(written, "entry.txt");
