const fs = require('fs');
const idx = fs.readFileSync('index.html', 'utf8');
const faq = fs.readFileSync('faq.html', 'utf8');

console.log('=== INDEX.HTML JSON-LD validation ===');
const idxBlocks = idx.split('<script type="application/ld+json">');
for (let bi = 0; bi < idxBlocks.length; bi++) {
  const block = idxBlocks[bi];
  try {
    const j = JSON.parse(block.split('</script>')[0].trim());
    console.log('Block', bi, 'type:', j['@type'] || 'top', 'items:', Array.isArray(j['@graph']) ? j['@graph'].length : 1);
    if (j['@type'] === 'FAQPage' && j.mainEntity) {
      console.log('  FAQ Qs:', j.mainEntity.map(q => q.name));
    }
    if (j['@type'] === 'HowTo' && j.name) {
      console.log('  HowTo name:', j.name);
    }
    if (j['@type'] === 'WebApplication' && j.name) {
      console.log('  WebApplication name:', j.name);
    }
    if (j['@type'] === 'Organization' && j.name) {
      console.log('  Organization name:', j.name);
    }
  } catch (e) {
    console.log('Block', bi, 'JSON ERROR:', e.message.slice(0, 80));
  }
}

console.log('\n=== FAQ.HTML JSON-LD validation ===');
const faqBlocks = faq.split('<script type="application/ld+json">');
for (let bi = 0; bi < faqBlocks.length; bi++) {
  const block = faqBlocks[bi];
  try {
    const j = JSON.parse(block.split('</script>')[0].trim());
    console.log('Block', bi, 'type:', j['@type'] || 'top', 'graphItems:', Array.isArray(j['@graph']) ? j['@graph'].length : 'top');
    if (j['@type'] === 'FAQPage' && j.mainEntity) {
      console.log('  FAQ Qs:', j.mainEntity.map(q => q.name));
    }
    if (j['@type'] === 'HowTo' && j.name) {
      console.log('  HowTo name:', j.name, 'steps:', (j.step || []).length);
    }
  } catch (e) {
    console.log('Block', bi, 'JSON ERROR:', e.message.slice(0, 80));
  }
}