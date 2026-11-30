const fs = require('fs');
const content = fs.readFileSync('blog/best-free-movie-streaming-sites-2026.html', 'utf8');

console.log('TL;DR anywhere:', content.toLowerCase().includes('tldr') || content.toLowerCase().includes('tl;dr') ? 'YES' : 'NO');

const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/);
if (mainMatch) {
  const main = mainMatch[1];
  const clean = main.replace(/<style[\s\S]*?<\/style>/g, '');
  const firstP = clean.match(/<p[^>]*>([^<]*<\/p>|[^<]+)/);
  if (firstP) {
    let pText = firstP[0].replace(/<[^>]+>/g, '').trim();
    console.log('First <p> text:', pText.substring(0, 150) + (pText.length > 150 ? '...' : ''));
  }
  const rawStart = main.slice(0, 300);
  console.log('First 300 chars raw:', rawStart.substring(0, 100) + (rawStart.length > 100 ? '...' : ''));
}

const allHrefs = content.match(/href="([^"]+)"/g) || [];
console.log('\nAll hrefs:');
allHrefs.forEach(h => {
  const href = h.match(/href="([^"]+)"/)[1];
  const isRoot = href.startsWith('../');
  const isSibling = !href.startsWith('../') && !href.match(/^https?:\/\//) && href.endsWith('.html');
  const isExternal = href.match(/^https?:\/\//);
  console.log('  ' + href + ' -> root=' + isRoot + ' sibling=' + isSibling + ' external=' + isExternal);
});