const fs=require('fs');
const s=fs.readFileSync('d:/WEBSITES/GitHub/Alisa Movies/blog/multi-language-subtitle-audio-guide.html','utf8');
const start=s.indexOf('<div class="legal-content">');
const faqIdx=s.indexOf('<!-- FAQ section -->');
const bodyText=s.substring(start,faqIdx).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const words=bodyText.split(' ').length;
console.log('Body word count (excluding FAQ section):',words);

const htmlQs=[...s.matchAll(/<h3 class="faq-q">(.+?)<\/h3>/g)].map(m=>m[1].trim());

// Manually extract JSON block text
const jsonStart = s.indexOf('{"@context":');
const jsonEnd = s.indexOf('</script>', jsonStart);
const jsonString = s.substring(jsonStart, jsonEnd);
const parsed=JSON.parse(jsonString);
const graph=parsed['@graph'];
const faqPage=graph.find(n=>n['@type']==='FAQPage');
const jsonQNames=faqPage.mainEntity.map(e=>e.name);

console.log('Match:',JSON.stringify(htmlQs)===JSON.stringify(jsonQNames));
if(JSON.stringify(htmlQs)!==JSON.stringify(jsonQNames)) {
    console.log('HTML Qs:',htmlQs);
    console.log('JSON Qs:',jsonQNames);
}
