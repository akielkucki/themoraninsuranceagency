// Copies the client reviews word for word from the old testimonials page into
// content/reviews.imported.json. Run it with: npm run reviews:import
//
// `npm run dev` and `npm run build` run it with --if-missing. Then it does
// nothing once the reviews are there, and a failure is only a warning.
import { readFile, writeFile } from "node:fs/promises";

const EXPECTED = 12;
const ifMissing = process.argv.includes("--if-missing");
const source =
  process.argv.slice(2).find((arg) => !arg.startsWith("--")) ??
  "http://moran-insurance.com/testimonials/default.html";
const target = new URL("../content/reviews.imported.json", import.meta.url);

if (ifMissing) {
  const current = JSON.parse(await readFile(target, "utf8"));
  if (current.length === EXPECTED) process.exit(0);
  process.on("uncaughtException", (error) => {
    console.warn(`Client reviews were not imported: ${error.message}`);
    process.exit(0);
  });
}

const html = source.startsWith("http")
  ? await fetch(source, { signal: AbortSignal.timeout(15_000) }).then((res) => {
      if (!res.ok) throw new Error(`${source} answered ${res.status}`);
      return res.text();
    })
  : await readFile(source, "utf8");

const start = html.indexOf('id="container0"');
const end = html.indexOf('id="footer"', start);
if (start < 0 || end < 0) {
  throw new Error("The page layout has changed. Nothing was written.");
}

const entities = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  hellip: "…", ndash: "–", mdash: "—", eacute: "é",
};

const lines = html
  .slice(html.indexOf(">", start) + 1, html.lastIndexOf("<", end))
  .replace(/<!--[\s\S]*?-->/g, " ")
  // Line breaks in the source are only wrapping. Real ones are tags.
  .replace(/\s+/g, " ")
  .replace(/<(?:br|hr)\b[^>]*>|<\/(?:p|div|h\d)>/gi, "\n")
  .replace(/<[^>]+>/g, "")
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&([a-z]+);/gi, (match, name) => entities[name] ?? match)
  .replace(/[ \u00a0]+/g, " ")
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean)
  .filter((line) => !/^See What Our Clients Have To Say/i.test(line));

// Each review ends with a line such as "- Name B."
const signature = /^[-–]\s*(\p{Lu}[\p{L}.]*(?: (?:and )?\p{Lu}[\p{L}.]*)*)$/u;
const reviews = [];
let text = [];
for (const line of lines) {
  const name = line.match(signature)?.[1];
  if (name) {
    reviews.push({ name, text: text.join(" ") });
    text = [];
  } else {
    text.push(line);
  }
}

if (reviews.length !== EXPECTED || reviews.some((r) => !r.text)) {
  throw new Error(
    `Expected ${EXPECTED} reviews and found ${reviews.length}. Nothing was written.`,
  );
}

await writeFile(target, `${JSON.stringify(reviews, null, 2)}\n`);
console.log(`Imported ${reviews.length} reviews:`);
for (const { name } of reviews) console.log(`  ${name}`);
