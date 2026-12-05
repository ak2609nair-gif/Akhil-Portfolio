// Prints /resume to public/Akhil_Nair_Resume.pdf (Chrome, real text, no header or footer)
// from a running dev or production server.
// Usage: npm run resume            (expects the site on http://localhost:3100)
//        npm run resume -- <url>   (any other address)
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const url = `${base}/resume`;
const out = resolve("public");
const chrome =
  process.env.CHROME ??
  (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");

const tmp = mkdtempSync(join(tmpdir(), "resume-"));
try {
  // 1. PDF, straight from the page.
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--user-data-dir=${join(tmp, "profile")}`,
    "--virtual-time-budget=4000",
    `--print-to-pdf=${join(out, "Akhil_Nair_Resume.pdf")}`,
    url,
  ], { stdio: "ignore" });

  console.log("Wrote public/Akhil_Nair_Resume.pdf");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
