// One Line: The Funniest Excuse for Being Late to Work — one line (138 chars, gate is 160).
// A length guard below throws if the line ever exceeds 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I sat through 20 minutes of another company's standup, gave my update, got assigned two tickets, and now I have two jobs.";

if (line.length > 160) {
  throw new Error(`Excuse line is ${line.length} chars, exceeding the 160-char limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
