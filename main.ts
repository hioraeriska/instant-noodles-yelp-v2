// Instant noodles, reviewing the human who keeps boiling them at 2 a.m.
// Beat one: the star rating folds straight into the complaint.
// Beat two: one concrete detail from that particular night — yesterday's
// coffee mug, because every bowl in the sink was dirty.
// Beat three: the turn. He called it self-care; the noodles tasted both
// the coffee and the excuse, and the last word lands the review.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rating = "★★★☆☆";
const scene =
  "He ate me from yesterday's coffee mug at 2:19 because every bowl was dirty,";
const excuse = "then called it self-care.";
const verdict = "I tasted both.";

const line = `${rating} ${scene} ${excuse} ${verdict}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
