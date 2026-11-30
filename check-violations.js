const fs = require("fs");
const html = fs.readFileSync("blog/how-to-stream-4k-movies-free.html", "utf8").toLowerCase();

const violations = [];

// Check for "#1"
if (html.includes("#1")) {
  violations.push({severity: "blocker", what: "Found #1 in HTML", where: "HTML content", fix: "Remove #1 claim"});
}

// Check for "guarantee"
if (html.includes("guarantee")) {
  violations.push({severity: "blocker", what: "Found guarantee in HTML", where: "HTML content", fix: "Remove guarantee claim"});
}

// Check for "unlimited"
if (html.includes("unlimited")) {
  violations.push({severity: "blocker", what: "Found unlimited in HTML", where: "HTML content", fix: "Remove unlimited claim"});
}

// Check for "best" site claims about Alisa
const lines = html.split("<");
lines.forEach((line, i) => {
  if (line.toLowerCase().includes("best") && line.toLowerCase().includes("alisa")) {
    violations.push({severity: "blocker", what: "Alisa claimed as best site", where: "Line " + i, fix: "Remove best claim about Alisa"});
  }
});

// Check for piracy/link-farm links in href values - simple approach
const hrefRegex = /href=["']([^"']*)["']/gi;
let hrefMatch;
while ((hrefMatch = hrefRegex.exec(html)) !== null) {
  const href = hrefMatch[1].toLowerCase();
  const piracySites = ["123movies", "putlocker", "fmovies", "gomovies", "watchseries", "solarmovie"];
  piracySites.forEach(site => {
    if (href.includes(site)) {
      violations.push({severity: "blocker", what: "Link to piracy site: " + site, where: "href=" + hrefMatch[1], fix: "Remove or redirect piracy link"});
    }
  });
}

// Also check page text for piracy site name mentions (outside links)
const textOnlyHtml = html.replace(/<[^>]*>/g, " ");
if (textOnlyHtml.includes("123movies") || textOnlyHtml.includes("putlocker") || textOnlyHtml.includes("fmovies")) {
  // Check if mentioned neutrally
  const hasCautionary = /caution|not host|third.?party|link/.test(textOnlyHtml);
  if (!hasCautionary) {
    violations.push({severity: "blocker", what: "Mention of piracy site without neutral framing in text", where: "HTML body text", fix: "Add neutral framing or remove"});
  }
}

console.log("Brand violations found:");
violations.forEach(v => console.log("  [" + v.severity + "] " + v.what + " (" + v.where + ")"));