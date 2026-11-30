const fs = require('fs');
const content = fs.readFileSync('d:/WEBSITES/GitHub/Alisa Movies/blog/legal-safe-free-streaming-guide.html', 'utf8');
const blocks = content.split('application/ld+json');
console.log('Number of LD+JSON blocks:', blocks.length - 1);
for (let i = 1; i < blocks.length; i++) {
  const start = blocks[i].indexOf('>') + 1;
  const end = blocks[i].lastIndexOf('</script>');
  if (start > 0 && end > start) {
    const jsonStr = blocks[i].substring(start, end).trim();
    try {
      const parsed = JSON.parse(jsonStr);
      console.log('Block', i, '@type:', parsed['@type'] || 'none');
    } catch (e) {
      console.log('Block', i, 'PARSE ERROR:', e.message);
    }
  }
}