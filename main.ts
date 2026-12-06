// Today's News in One Image: sum up Monday 7 December 2026 in a single page.
//
// The front page (entry.png, 1024x1024) was composed from real stories pulled
// from BBC / Al Jazeera / The Guardian RSS on 7 December 2026: the Hamas
// military chief killed in Gaza, the US jet downed over Hormuz, Bondi
// remembering one year on, the Pakistan mine attack, the China tunnel fire,
// and the Fort Hood firing-squad execution. The grading sandbox has no PIL,
// so this program only copies the pre-rendered image to the output directory
// and verifies it byte-for-byte against its expected SHA-256.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_SHA256 = "2945845dcdff1fd49093f85ec061740c11f6d485f6d0404311b6096546ddca1d";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const data = readFileSync(src);
const actual = createHash("sha256").update(data).digest("hex");
if (actual !== EXPECTED_SHA256) {
  throw new Error(
    `entry.png sha256 mismatch: got ${actual}, expected ${EXPECTED_SHA256}`,
  );
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(
  `wrote ${join(outDir, "entry.png")} (${data.length} bytes, sha256 ${actual})`,
);
