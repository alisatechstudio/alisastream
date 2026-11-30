const fs=require('fs');
const s=fs.readFileSync('d:/WEBSITES/GitHub/Alisa Movies/blog/multi-language-subtitle-audio-guide.html','utf8');

// Extract the JSON-LD content between script tags
const jsonStart = s.indexOf('<script type="application/ld+json">') + '<script type="application/ld+json">'.length;
const jsonEnd = s.indexOf('</script>', jsonStart);
const jsonString = s.substring(jsonStart, jsonEnd).trim();

// Parse the JSON
let parsed;
try {
    parsed = JSON.parse(jsonString);
} catch (err) {
    console.error('JSON parsing failed:', err.message);
    process.exit(1);
}

// Extract body text (between <div class="legal-content"> and <!-- FAQ section -->)
const start = s.indexOf('<div class="legal-content">');
const faqIdx = s.indexOf('<!-- FAQ section -->');
const bodyText = s.substring(start, faqIdx);
const textOnly = bodyText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const words = textOnly.split(' ').length;
console.log('Body word count (excluding FAQ section):', words);

// Extract HTML FAQ questions
const htmlQs = [...s.matchAll(/<h3 class="faq-q">(.+?)<\/h3>/g)].map(m => m[1].trim());
console.log('HTML FAQ questions:', htmlQs);

// Extract JSON-LD FAQ questions
const graph = parsed['@graph'];
const faqPage = graph.find(n => n['@type'] === 'FAQPage');
const jsonQNames = faqPage.mainEntity.map(e => e.name);
console.log('JSON-LD FAQ questions:', jsonQNames);

// Verify they match
const match = JSON.stringify(htmlQs) === JSON.stringify(jsonQNames);
console.log('FAQ match:', match);

// Exit with error if mismatch
if (!match) {
    process.exit(1);
}
