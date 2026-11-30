const fs = require("fs");
const FILE = "d:/WEBSITES/GitHub/Alisa Movies/blog/best-free-movie-streaming-sites-2026.html";
const s = fs.readFileSync(FILE, "utf8");

// --- CHECK 1: JSON-LD extraction + parse ---
// Extract every application/ld+json block and JSON.parse it (robust method).
const blocks = [];
const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
let m;
while ((m = re.exec(s)) !== null) {
  blocks.push(m[1]);
}
console.log("CHECK 1 - JSON-LD extraction + parse");
console.log("  script type=application/ld+json blocks found:", blocks.length);
let parseOk = true;
let graph = null;
blocks.forEach((b, i) => {
  try {
    const p = JSON.parse(b.trim());
    graph = p["@graph"] || p;
    console.log("  block " + i + " PARSE OK -> @graph @types: " + (p["@graph"] ? p["@graph"].map(n => n["@type"]).join(", ") : "single node " + p["@type"]));
  } catch (e) {
    parseOk = false;
    console.log("  block " + i + " PARSE FAILED: " + e.message);
  }
});

// --- CHECK 2: FAQ 1:1 match (HTML vs JSON-LD), questions AND answers, exact ---
console.log("\nCHECK 2 - FAQ 1:1 match (questions + answers, exact string compare)");
const htmlQs = [...s.matchAll(/<h3 class="faq-q">(.+?)<\/h3>/g)].map(x => x[1].replace(/\s+/g, " ").trim());
const htmlAs = [...s.matchAll(/<p class="faq-a">([\s\S]*?)<\/p>/g)].map(x => x[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());

const faqPage = Array.isArray(graph) ? null : (graph || []).find ? null : null;
let faqNode = null;
const anyGraph = graph;
if (anyGraph) {
  const nodes = Array.isArray(anyGraph) ? anyGraph : [anyGraph];
  faqNode = nodes.find(n => n["@type"] === "FAQPage");
}
let jsonQs = [], jsonAs = [];
if (faqNode && faqNode.mainEntity) {
  jsonQs = faqNode.mainEntity.map(e => e.name.trim());
  jsonAs = faqNode.mainEntity.map(e => (e.acceptedAnswer ? e.acceptedAnswer.text : "").trim());
} else if (s.includes('"FAQPage"')) {
  // fallback: raw regex only within FAQPage (proper, bounded)
  const startIdx = s.indexOf('"FAQPage"');
  const endIdx = s.indexOf('"BreadcrumbList"', startIdx);
  const faqOnly = s.substring(startIdx, endIdx > 0 ? endIdx : s.length);
  jsonQs = [...faqOnly.matchAll(/"name"\s*:\s*"([^"]+)"/g)].map(x => x[1].trim());
  jsonAs = [...faqOnly.matchAll(/"text"\s*:\s*"([^"]+)"/g)].map(x => x[1].trim());
}

console.log("  HTML questions:", htmlQs.length, "| JSON-LD questions:", jsonQs.length);
console.log("  HTML answers:  ", htmlAs.length,  "| JSON-LD answers:  ", jsonAs.length);

let qMatch = htmlQs.length === jsonQs.length && htmlQs.every((q, i) => q === jsonQs[i]);
let aMatch = htmlAs.length === jsonAs.length && htmlAs.every((a, i) => a === jsonAs[i]);
console.log("  Questions 1:1 match:", qMatch ? "PASS" : "FAIL");
console.log("  Answers   1:1 match:", aMatch ? "PASS" : "FAIL");

// If answers differ only by HTML entity decoding, note it
if (!aMatch) {
  htmlAs.forEach((a, i) => {
    const j = (jsonAs[i] || "").replace(/&amp;/g, "&");
    const ok = a === j;
    if (!ok) {
      console.log("  ans " + (i + 1) + " diff -> HTML=" + JSON.stringify(a.slice(0, 80)));
      console.log("              JSON=" + JSON.stringify((jsonAs[i] || "").slice(0, 80)));
    }
  });
}
if (!qMatch) {
  console.log("  HTML Qs:", JSON.stringify(htmlQs));
  console.log("  JSON Qs:", JSON.stringify(jsonQs));
}

console.log("\nRESULT: JSON-LD parse " + (parseOk ? "OK" : "FAILED") + " | FAQ 1:1 " + ((qMatch && aMatch) ? "CLEAN" : "DIRTY"));
process.exit(parseOk && qMatch && aMatch ? 0 : 1);
