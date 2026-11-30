const fs = require("fs");
const content = fs.readFileSync("d:/WEBSITES/GitHub/Alisa Movies/blog/best-free-movie-streaming-sites-2026.html", "utf8");

// Extract HTML FAQ questions and answers
const htmlQuestions = [];
const htmlAnswers = [];
let faqMatch;
const faqRegex = /<div class="faq-item">\s*<h3 class="faq-q">([^<]+)<\/h3>\s*<p class="faq-a">([^<]+)<\/p>\s*<\/div>/g;
while ((faqMatch = faqRegex.exec(content)) !== null) {
  htmlQuestions.push(faqMatch[1]);
  htmlAnswers.push(faqMatch[2]);
}

// Extract JSON-LD FAQ questions
const ldQuestions = [];
const ldAnswers = [];
const ldStart = content.indexOf('"FAQPage"');
if (ldStart >= 0) {
  const ldSection = content.substring(ldStart);
  const qRegex = /"name": "([^"]+)"/g;
  let qMatch;
  while ((qMatch = qRegex.exec(ldSection)) !== null) {
    ldQuestions.push(qMatch[1]);
  }
  const aRegex = /"text": "([^"]+)"/g;
  let aMatch;
  while ((aMatch = aRegex.exec(ldSection)) !== null) {
    ldAnswers.push(aMatch[1]);
  }
}

console.log("HTML FAQ questions:", htmlQuestions.length);
console.log("HTML FAQ answers:", htmlAnswers.length);
console.log("LD FAQ questions:", ldQuestions.length);
console.log("LD FAQ answers:", ldAnswers.length);

console.log("\n--- Matching check ---");
htmlQuestions.forEach((q, i) => {
  const ldQ = ldQuestions[i] || "MISSING";
  const ldA = ldAnswers[i] || "MISSING";
  const match = q === ldQ ? "MATCH" : "MISMATCH";
  console.log(`Q${i+1}: HTML="${q.substring(0, 50)}..." | LD="${ldQ.substring(0, 50)}..." => ${match}`);
});