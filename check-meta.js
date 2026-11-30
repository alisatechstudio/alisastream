const fs = require("fs");
const html = fs.readFileSync("blog/how-to-stream-4k-movies-free.html", "utf8");

// Check meta tags
const titleMatch = html.match(/<title>([^<]+)<\/title>/);
console.log("Title: " + (titleMatch ? titleMatch[1] : "not found"));
if (titleMatch) {
  const titleLen = titleMatch[1].length;
  console.log("Title length: " + titleLen + " chars (under 65: " + (titleLen <= 65 ? "YES" : "NO") + ")");
}

// Meta description
const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
if (descMatch) {
  const desc = descMatch[1];
  const descLen = desc.length;
  console.log("Meta description length: " + descLen + " chars (140-160: " + (descLen >= 140 && descLen <= 160 ? "YES" : "NO") + ")");
  console.log("Description: " + desc);
}

// Count h1 tags
const h1Matches = html.match(/<h1[^>]*>/g);
console.log("H1 count: " + (h1Matches ? h1Matches.length : 0));

// Check canonical
const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
console.log("Canonical: " + (canonicalMatch ? canonicalMatch[1] : "not found"));

// Find all href and src values
const attrRegex = /(?:href|src)=["']([^"']*)["']/gi;
let m;
const seen = new Set();
while ((m = attrRegex.exec(html)) !== null) {
  seen.add(m[1]);
}

console.log("\nAll href/src values:");
[...seen].sort().forEach(v => {
  let kind = "unknown";
  if (v.startsWith("https://") || v.startsWith("http://")) kind = "absolute";
  else if (v.startsWith("../")) kind = "relative ../";
  else if (v.startsWith("#")) kind = "anchor";
  else if (v === "") kind = "empty";
  else kind = "sibling";
  console.log("  [" + kind + "] " + v);
});

// Extractability checks
const firstContentPara = html.match(/<article[^>]*>\s*<h1[^>]*>.*?<\/h1>\s*<p[^>]*>(.*?)<\/p>/s);
console.log("\nFirst content paragraph: " + (firstContentPara ? firstContentPara[1].substring(0, 100) + "..." : "not found"));

// Count question-shaped H2s
const h2Regex = /<h2[^>]*>(.*?)<\/h2>/g;
let h2m;
const h2s = [];
while ((h2m = h2Regex.exec(html)) !== null) {
  h2s.push(h2m[1]);
}
console.log("\nAll H2s:");
h2s.forEach((h, i) => console.log("  " + (i+1) + ": " + h));
const questionH2s = h2s.filter(h => h.includes("?"));
console.log("Question-shaped H2 count: " + questionH2s.length + " (need >= 4)");

// Check for table
console.log("Table present: " + (html.includes("<table") ? "YES" : "NO"));

// Check "Last Updated: November 30, 2026"
console.log("Last Updated shown: " + (html.includes("Last Updated: November 30, 2026") ? "YES" : "NO"));

// Word count of body copy
const bodyMatch = html.match(/<body[^>]*>(.*?)<\/body>/s);
if (bodyMatch) {
  const body = bodyMatch[1];
  // Remove all HTML tags to get text content
  const textOnly = body.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ");
  const words = textOnly.split(/\s+/).filter(w => w.trim().length > 0);
  console.log("\nApprox word count of body: " + words.length + " (target 1000-2000: " + (words.length >= 1000 && words.length <= 2000 ? "YES" : "NO") + ")");
}
