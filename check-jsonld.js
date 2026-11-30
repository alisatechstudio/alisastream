const fs = require('fs');
const content = fs.readFileSync('blog/best-free-movie-streaming-sites-2026.html', 'utf8');
const blocks = content.split('<script type="application/ld+json">');
const graph = JSON.parse(blocks[1].split('</script>')[0].trim())['@graph'] || [];
console.log('=== JSON-LD VALIDATION ===');
console.log('Graph item types:', graph.map(g => g['@type']).join(', '));

// Article check
const article = graph.find(g => g['@type'] === 'Article');
console.log('\n=== ARTICLE ===');
if (article) {
  console.log('headline:', article.headline ? 'OK' : 'MISSING');
  console.log('author:', article.author ? 'OK' : 'MISSING');
  console.log('publisher:', article.publisher ? 'OK' : 'MISSING');
  console.log('datePublished:', article.datePublished ? 'OK' : 'MISSING');
  console.log('dateModified:', article.dateModified ? 'OK' : 'MISSING');
} else console.log('NO ARTICLE FOUND');

// ItemList check
const itemList = graph.find(g => g['@type'] === 'ItemList');
console.log('\n=== ITEMLIST ===');
if (itemList && itemList.itemListElement) {
  console.log('Count:', itemList.itemListElement.length);
  itemList.itemListElement.forEach((item, idx) => {
    console.log('  Item ' + (idx+1) + ':', item.name);
  });
} else console.log('NO ITEMLIST FOUND');

// FAQPage check
const faqPage = graph.find(g => g['@type'] === 'FAQPage');
console.log('\n=== FAQPAGE ===');
if (faqPage && faqPage.mainEntity) {
  console.log('Count:', faqPage.mainEntity.length);
  faqPage.mainEntity.forEach((q, idx) => {
    console.log('  Q ' + (idx+1) + ':', q.name);
  });
} else console.log('NO FAQPAGE FOUND');

// BreadcrumbList check
const breadcrumb = graph.find(g => g['@type'] === 'BreadcrumbList');
console.log('\n=== BREADCRUMBLIST ===');
if (breadcrumb && breadcrumb.itemListElement) {
  console.log('Count:', breadcrumb.itemListElement.length);
  breadcrumb.itemListElement.forEach((item, idx) => {
    console.log('  ' + (idx+1) + '. ' + item.name);
  });
} else console.log('NO BREADCRUMBLIST FOUND');

// HowTo check
const howTo = graph.find(g => g['@type'] === 'HowTo');
console.log('\n=== HOWTO ===');
if (howTo) {
  console.log('Found. Name:', howTo.name);
  console.log('Steps:', (howTo.step || []).length);
} else {
  console.log('Not present (OK, not required)');
}

// HTML FAQ comparison
console.log('\n=== HTML FAQ COMPARISON ===');
const htmlFaqs = [];
const regex = /<h3 class="faq-q">(.*?)<\/h3>/g;
let match;
while ((match = regex.exec(content)) !== null) {
  htmlFaqs.push(match[1].trim());
}
console.log('HTML FAQ count:', htmlFaqs.length);
htmlFaqs.forEach((q, idx) => console.log('  HTML Q ' + (idx+1) + ':', q));

// Compare
if (faqPage && faqPage.mainEntity) {
  const jsonFaqs = faqPage.mainEntity.map(q => q.name.trim());
  console.log('\nFAQ MISMATCH CHECK:');
  if (htmlFaqs.length !== jsonFaqs.length) {
    console.log('  COUNT MISMATCH: HTML=' + htmlFaqs.length + ' JSON-LD=' + jsonFaqs.length);
  } else {
    for (let i = 0; i < htmlFaqs.length; i++) {
      if (htmlFaqs[i] !== jsonFaqs[i]) {
        console.log('  MISMATCH AT POSITION ' + (i+1) + ': HTML="' + htmlFaqs[i] + '" JSON-LD="' + jsonFaqs[i] + '"');
      }
    }
    console.log('  FAQs match 1:1 in same order: ' + (htmlFaqs.length === jsonFaqs.length && htmlFaqs.every((q,i) => q === jsonFaqs[i])));
  }
}