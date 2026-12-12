import { copyFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sourcePdf = join(__dirname, "..", "NAMAN SONI RESUME.pdf");
const targetPdf = join(__dirname, "..", "public", "resume.pdf");

if (existsSync(sourcePdf)) {
  copyFileSync(sourcePdf, targetPdf);
  console.log(`Copied authentic resume from ${sourcePdf} to ${targetPdf}`);
} else {
  console.warn("Original NAMAN SONI RESUME.pdf not found; skipping copy.");
}
