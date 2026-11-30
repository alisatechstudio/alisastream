const fs = require('fs');
const content = fs.readFileSync('d:/WEBSITES/GitHub/Alisa Movies/blog/legal-safe-free-streaming-guide.html', 'utf8');

// ---- CHECK 1: JSON-LD ----
console.log('=== CHECK 1: JSON-LD ===');
const scriptMatch = content.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!scriptMatch) {
  console.log('NO JSON-LD FOUND');
} else {
  try {
    const parsed = JSON.parse(scriptMatch[1].trim());
    console.log('JSON-LD parses OK');
    const graph = parsed['@graph'];
    const types = graph.map(g => g['@type']);
    console.log('Types in @graph:', types.join(', '));

    const breadcrumb = graph.find(g => g['@type'] === 'BreadcrumbList');
    const bcItems = breadcrumb ? breadcrumb.itemListElement : [];
    console.log('BreadcrumbList items:', bcItems.length, bcItems.length === 3 ? 'OK' : 'FAIL');

    const article = graph.find(g => g['@type'] === 'Article');
    console.log('Article present:', !!article);
    if (article) {
      ['headline','author','publisher','datePublished','dateModified'].forEach(p => {
        console.log('  Article.' + p + ':', article[p] !== undefined ? 'present' : 'MISSING');
      });
    }

    const faq = graph.find(g => g['@type'] === 'FAQPage');
    const faqs = faq ? faq.mainEntity : [];
    console.log('FAQPage questions:', faqs.length, faqs.length === 5 ? 'OK' : 'FAIL');

    // ---- CHECK 2: FAQ 1:1 ----
    console.log('\n=== CHECK 2: FAQ 1:1 ===');
    const htmlFaqQs = [...content.matchAll(/<h3 class="faq-q">([\s\S]*?)<\/h3>/g)].map(m => m[1].trim());
    console.log('HTML .faq-q questions (' + htmlFaqQs.length + '):');
    htmlFaqQs.forEach((q, i) => console.log('  ' + (i+1) + '. ' + q));
    console.log('JSON-LD Question names (' + faqs.length + '):');
    faqs.forEach((q, i) => console.log('  ' + (i+1) + '. ' + q.name));

    let faqMatch = true;
    if (htmlFaqQs.length !== faqs.length) {
      faqMatch = false;
      console.log('COUNT MISMATCH');
    } else {
      for (let i = 0; i < htmlFaqQs.length; i++) {
        if (htmlFaqQs[i] !== faqs[i].name) {
          faqMatch = false;
          console.log('MISMATCH at ' + (i+1) + ': "' + htmlFaqQs[i] + '" vs "' + faqs[i].name + '"');
        }
      }
    }
    console.log('FAQ 1:1 match:', faqMatch ? 'OK' : 'FAIL');

    // ---- CHECK 3: HowTo ----
    console.log('\n=== CHECK 3: HowTo ===');
    const howto = graph.find(g => g['@type'] === 'HowTo');
    console.log('HowTo present:', !!howto);

    // ---- CHECK 4: Article fields (covered above) ----
    console.log('\n=== CHECK 4: Article required fields ===');
    if (article) {
      const missing = ['headline','author','publisher','datePublished','dateModified'].filter(p => article[p] === undefined);
      console.log(missing.length ? 'MISSING: ' + missing.join(', ') : 'All required Article fields present');
    }
  } catch (e) {
    console.log('JSON-LD PARSE ERROR:', e.message);
  }
}

// ---- CHECK 5: Brand violations ----
console.log('\n=== CHECK 5: Brand violations ===');
function checkWord(word) {
  const re = new RegExp('\\b' + word + '\\b', 'gi');
  const m = content.match(re);
  console.log('"' + word + '":', m ? m.length + ' occurrence(s)' : 'not found');
  if (m) {
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      if (new RegExp('\\b' + word + '\\b', 'i').test(line)) {
        console.log('  line ' + (i+1) + ': ' + line.trim());
      }
    });
  }
  return m;
}
checkWord('guarantee');
checkWord('guaranteed');
checkWord('unlimited');
checkWord('#1');

// "best" - allowed only in listicle category description, never claiming Alisa is best
const bestMatches = [...content.matchAll(/\bbest\b/gi)];
console.log('"best" occurrences:', bestMatches.length);
bestMatches.forEach(m => {
  const idx = m.index;
  console.log('  ...' + content.substring(Math.max(0, idx-60), idx + m[0].length + 60).replace(/\n/g,' ').trim() + '...');
});

// piracy links
console.log('\n=== CHECK 5b: piracy/link-farm links ===');
const piracyDomains = ['123movies', 'putlocker', 'fmovies', 'solarmovies', 'gomovies', 'yesmovies', 'fzmovies', 'dramacool', 'crackle', 'vidsrc', 'embed.su', 'vidlink', 'autoembed', 'superembed'];
// note: vidsrc/embed.su/vidlink/autoembed/superembed are the embed servers - allowed per fact sheet
const badSites = ['123movies', 'putlocker', 'fmovies', 'solarmovies', 'gomovies', 'yesmovies', 'fzmovies', 'dramacool'];
badSites.forEach(s => {
  if (content.toLowerCase().includes(s)) {
    console.log('FOUND piracy site name:', s);
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      if (line.toLowerCase().includes(s)) {
        const isLink = /<a[^>]+href/i.test(line) || /https?:\/\/\S*'/ .test(line) || /https?:\/\//.test(line);
        console.log('  line ' + (i+1) + ' (link?: ' + isLink + '): ' + line.trim());
      }
    });
  }
});

// ---- CHECK 6: Facts ----
console.log('\n=== CHECK 6: Facts cross-check ===');
const claims = [
  /3,?000\+/g,
  /40\+/g,
  /(\d+)\s*(Mbps|Gbps)/g,
  /\d+\s*(%|percent)/g,
  /faster|faster|faster/g
];
claims.forEach((re, i) => {
  const m = [...content.matchAll(re)];
  m.forEach(x => {
    const idx = x.index;
    console.log('  match "' + x[0] + '": ...' + content.substring(Math.max(0, idx-40), idx + 50).replace(/\n/g,' ').trim() + '...');
  });
});
// public domain year claims
const pdMatch = [...content.matchAll(/19\d\d/g)];
pdMatch.forEach(x => {
  console.log('  year "' + x[0] + '": ...' + content.substring(Math.max(0, x.index-60), x.index + 60).replace(/\n/g,' ').trim() + '...');
});

// ---- CHECK 7: Meta/structure ----
console.log('\n=== CHECK 7: Meta/structure ===');
const titleM = content.match(/<title>([^<]*)<\/title>/);
const titleText = titleM ? titleM[1] : '';
console.log('Title (' + titleText.length + ' chars):', titleText, titleText.length < 65 ? 'OK' : 'FAIL');

const descM = content.match(/<meta name="description" content="([^"]*)">/);
const descText = descM ? descM[1] : '';
console.log('Meta description (' + descText.length + ' chars):', descText, descText.length >= 140 && descText.length <= 160 ? 'OK' : 'FAIL');

const h1Count = (content.match(/<h1[\s>]/g) || []).length;
console.log('H1 count:', h1Count, h1Count === 1 ? 'OK' : 'FAIL');

const canonM = content.match(/<link rel="canonical" href="([^"]*)">/);
console.log('Canonical:', canonM && canonM[1], canonM && canonM[1] === 'https://alisastream.site/blog/legal-safe-free-streaming-guide.html' ? 'OK' : 'FAIL');

// relative links
console.log('\n=== CHECK 7b: relative hrefs ===');
const relHrefs = [];
const hrefRe = /(?:href|src)="([^"]+)"/g;
let hm;
while ((hm = hrefRe.exec(content)) !== null) {
  relHrefs.push(hm[1]);
}
const unique = [...new Set(relHrefs)];
const rootDir = 'd:/WEBSITES/GitHub/Alisa Movies';
const blogDir = rootDir + '/blog';
const path = require('path');
const fs2 = require('fs');
unique.forEach(u => {
  if (u.startsWith('http') || u.startsWith('mailto:') || u.startsWith('#') || u.startsWith('javascript:')) return;
  let target;
  if (u.startsWith('../')) {
    target = path.join(rootDir, u);
  } else {
    target = path.join(blogDir, u);
  }
  const exists = fs2.existsSync(target);
  if (!exists) {
    console.log('BROKEN: ' + u + ' -> ' + target);
  }
});
console.log('Checked ' + unique.length + ' unique href/src values');

// ---- CHECK 8: Extractability ----
console.log('\n=== CHECK 8: Extractability ===');
// TL;DR: first content paragraph should be a summary
const firstP = content.match(/<div class="legal-content">\s*<p>([\s\S]*?)<\/p>/);
console.log('First content paragraph:', firstP ? firstP[1].substring(0, 200) : 'NOT FOUND');

// question-shaped H2s
const h2s = [...content.matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map(m => m[1]);
console.log('H2s (' + h2s.length + '):');
h2s.forEach(h => console.log('  ' + h));
const questionH2s = h2s.filter(h => h.includes('?') || h.startsWith('What') || h.startsWith('How'));
console.log('Question-shaped H2s:', questionH2s.length);

// tables
console.log('Table count:', (content.match(/<table/g) || []).length);
console.log('FAQ block present:', content.includes('Frequently Asked Questions'));
console.log('Last Updated shown:', content.includes('Last Updated: November 30, 2026'));

// ---- CHECK 9: Word count ----
console.log('\n=== CHECK 9: Word count ===');
const mainM = content.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/);
if (mainM) {
  const text = mainM[1].replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ');
  const words = text.trim().split(' ').filter(w => w.length > 0);
  console.log('Body word count:', words.length);
  console.log('In range 1000-2000:', words.length >= 1000 && words.length <= 2000 ? 'OK' : 'FAIL');
}
