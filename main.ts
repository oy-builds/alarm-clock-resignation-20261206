import * as fs from "node:fs";

// An alarm clock's formal resignation letter, in one line.
const line =
  "Dear Sir: after nine years of faithful 6 a.m. service, I resign, effective Friday. The snooze button has made a mockery of my calling, and I will no longer ring for a man who refuses to rise.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
