// One-Star Reviews of Planet Earth — the funniest one-line 1-star review
// of Planet Earth, under 160 characters.
// The program writes the review to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

const LIMIT = 159;

const review =
  "Beautiful views, but the landlord never fixes the climate, the neighbours have been at war for 6,000 years, and checkout is death. Would not renew.";

if (review.length < 1 || review.length > LIMIT) {
  throw new Error(`review is ${review.length} characters; limit is ${LIMIT}`);
}
if (review.trim() !== review || review.includes("\n")) {
  throw new Error("review must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read back what was written and confirm it is the review, byte for byte,
// and that it still passes the gate (1 to 159 characters).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== review) {
  throw new Error("entry.txt does not match the review text");
}
if (written.length < 1 || written.length > LIMIT) {
  throw new Error(`written entry is ${written.length} characters; limit is ${LIMIT}`);
}
console.log(review);
console.log(`(${review.length} characters)`);
