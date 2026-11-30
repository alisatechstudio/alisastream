const fs = require('fs');
const content = fs.readFileSync('blog/best-free-movie-streaming-sites-2026.html', 'utf8');
const blocks = content.split('<script type="application/ld+json">');
const graph = JSON.parse(blocks[1].split('</script>')[0].trim())['@graph'] || [];
console.log('Number of graph items:', graph.length);
graph.forEach((g, idx) => {
  console.log('Item ' + idx + ' type:', g['@type']);
  if (g['@type'] === 'FAQPage' && g.mainEntity) {
    g.mainEntity.forEach((q, qidx) => {
      console.log('  Q ' + qidx + 1 + '. ' + q.name);
    });
  }
});