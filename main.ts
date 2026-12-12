import { mkdirSync, writeFileSync } from "node:fs";

const notice =
  "Your session has expired for your security. Please log in again, re-enter the code we just sent, and pretend this was protection, not amnesia.";

if (notice.length > 199) throw new Error("entry line too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", notice + "\n", "utf8");
