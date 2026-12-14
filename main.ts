import fs from "fs";
import path from "path";

process.umask(0o022);

const excuse =
  "Sorry, I finished the easy 90% on Tuesday, then spent three days avoiding the 10% that was the actual job.";

if (excuse.length < 1 || excuse.length > 280) {
  throw new Error("entry line length out of range: " + excuse.length);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, excuse + "\n");
fs.chmodSync(outFile, 0o644);
