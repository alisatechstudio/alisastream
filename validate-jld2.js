const fs = require('fs');
const idx = fs.readFileSync('index.html', 'utf8');
const faq = fs.readFileSync('faq.html', 'utf8');

console.log('=== INDEX.HTML JSON-LD validation ===');
const idxBlocks = idx.split('<script type="application/ld+json">');
for (let bi = 1; bi < idxBlocks.length; bi++) {
  const block = idxBlocks[bi].split('</script>')[0].trim();
  try {
    const j = JSON.parse(block);
    console.log('Block', bi, 'type:', j['@type'] || 'top', 'graphItems:', Array.isArray(j['@graph']) ? j['@graph'].length : 1);
    if (Array.isArray(j['@graph'])) {
      j['@graph'].forEach((item, i) => {
        console.log('  Graph[' + i + ']:', item['@type'], item.name ? 'name=' + item.name : '', item['@id'] ? 'id=' + item['@id'] : '');
        if (item['@type'] === 'FAQPage' && item.mainEntity) {
          console.log('    FAQ Qs (' + item.mainEntity.length + '):');
          item.mainEntity.forEach((q, qi) => console.log('      ' + (qi + 1) + '. ' + q.name));
        }
        if (item['@type'] === 'HowTo') {
          console.log('    HowTo:', item.name, 'steps:', (item.step || []).length);
        }
        if (item['@type'] === 'WebApplication') {
          console.log('    WebApplication:', item.name);
        }
        if (item['@type'] === 'Offer') {
          console.log('    Offer price:', item.price, item.priceCurrency);
        }
      });
    }
  } catch (e) {
    console.log('Block', bi, 'JSON ERROR:', e.message.slice(0, 120));
    console.log('First 200 chars:', block.slice(0, 200));
  }
}

console.log('\n=== FAQ.HTML JSON-LD validation ===');
const faqBlocks = faq.split('<script type="application/ld+json">');
for (let bi = 1; bi < faqBlocks.length; bi++) {
  const block = faqBlocks[bi].split('</script>')[0].trim();
  try {
    const j = JSON.parse(block);
    console.log('Block', bi, 'type:', j['@type'] || 'top', 'graphItems:', Array.isArray(j['@graph']) ? j['@graph'].length : 'top');
    if (Array.isArray(j['@graph'])) {
      j['@graph'].forEach((item, i) => {
        console.log('  Graph[' + i + ']:', item['@type'], item.name ? 'name=' + item.name : '', item['@id'] ? 'id=' + item['@id'] : '');
        if (item['@type'] === 'FAQPage' && item.mainEntity) {
          console.log('    FAQ Qs (' + item.mainEntity.length + '):');
          item.mainEntity.forEach((q, qi) => console.log('      ' + (qi + 1) + '. ' + q.name));
        }
        if (item['@type'] === 'HowTo') {
          console.log('    HowTo:', item.name, 'steps:', (item.step || []).length);
        }
      });
    }
  } catch (e) {
    console.log('Block', bi, 'JSON ERROR:', e.message.slice(0, 120));
    console.log('First 200 chars:', block.slice(0, 200));
  }
}