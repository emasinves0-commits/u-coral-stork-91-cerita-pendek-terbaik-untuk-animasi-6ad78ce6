// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// Writes one short story (UTF-8, 1-1000 characters) to entry.txt in the
// output directory the grader provides, for the house judge to read.
//
// The story: "The Minute That Refused to Finish". When Brinewick's tower
// clock strikes thirteen, one minute escapes as a brass moth and time
// freezes. Wren, the clockkeeper's apprentice, chases it to the belfry
// she has avoided since her father fell from it, learns the moth is the
// unfinished minute of his fall, and chooses to let it fly rather than
// net it into an eternal tick. Chosen after GLM-5.3-flash duels against
// the live field leader and two sibling drafts (see builder report).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARAGRAPHS: string[] = [
  "When Brinewick's tower clock struck thirteen, a minute escaped — a brass moth, wings glowing — and time froze: a cup stopped mid-fall, gulls hung in the sky. Wren, sixteen, the clockkeeper's apprentice, touched her father's key. She had not passed its last landing since he fell from it.",
  "She ran anyway: slid under an orange cart, climbed laundry lines while the moth chewed seconds off the bell's echo, grew kite-sized, flew to the belfry. At the last landing Wren stopped, boots nailed down, the drop yawning beside her. The moth waited, wings open. She climbed.",
  "Net raised, she saw in its wing, folded like a photograph, the minute her father fell. The moth was not stealing time; it was the one minute that refused to be finished. Net it, and it would tick forever. Wren lowered the net, opened the shutters, let it fly into sunrise. The cup shattered; the gulls cried. She fitted her father's key into the clock, turned it once — and Brinewick ticked on, one minute lighter, finally past it.",
];

const STORY = PARAGRAPHS.join("\n\n");
const MAX_CHARS = 1000;

function checkStory(text: string): string {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`Story must be 1-${MAX_CHARS} characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Story must not be only white space");
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), checkStory(STORY), "utf8");
