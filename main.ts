import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDirectory, "entry.png");
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const destinationPath = join(outputDirectory, "entry.png");

mkdirSync(outputDirectory, { recursive: true });

let sameFile = false;
try {
  const source = statSync(sourcePath);
  const destination = statSync(destinationPath);
  sameFile = source.dev === destination.dev && source.ino === destination.ino;
} catch {
  // A missing destination is the normal copy case.
}

if (!sameFile) {
  try {
    copyFileSync(sourcePath, destinationPath);
  } catch {
    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(destinationPath, readFileSync(sourcePath));
  }
}
