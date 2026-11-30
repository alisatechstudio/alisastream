const fs = require('fs');
const content = fs.readFileSync('blog/best-free-movie-streaming-sites-2026.html', 'utf8');

let issues = [];

// Check brand violations
if (content.includes('#1')) issues.push({severity: 'minor', what: 'Contains "#1" claim', fix: 'Remove or rephrase'});
if (content.toLowerCase().includes('guarantee')) issues.push({severity: 'minor', what: 'Contains "guaranteed" or "guarantee"', fix: 'Remove or rephrase'});
if (content.toLowerCase().includes('unlimited')) issues.push({severity: 'minor', what: 'Contains "unlimited"', fix: 'Remove or rephrase'});

// Check for piracy/link-farm site links in href values
const externalLinks = content.match(/href="([^"]+)"/g) || [];
const piracySites = ['123movies', 'putlocker', 'fmovies', 'gomovies', 'watch-series'];
piracySites.forEach(site => {
  const found = externalLinks.some(l => l.includes(site));
  if (found) {
    issues.push({severity: 'blocker', what: 'Link to piracy/link-farm site: ' + site, fix: 'Remove or noindex the link'});
  }
});

// Check word count
const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/);
if (mainMatch) {
  const body = mainMatch[1];
  const words = body.split(/\s+/).filter(w => w.length > 0).length;
  if (words < 1000 || words > 2000) {
    issues.push({severity: 'minor', what: 'Word count ' + words + ' outside 1000-2000 range', fix: 'Adjust body copy length'});
  }
}

// Check last updated
if (!content.includes('Last Updated: November 30, 2026')) {
  issues.push({severity: 'minor', what: 'Missing "Last Updated: November 30, 2026"', fix: 'Add the Last Updated timestamp'});
}

// Summary
console.log('=== ISSUES FOUND ===');
if (issues.length === 0) {
  console.log('No issues found - all checks pass!');
} else {
  issues.forEach((i, idx) => {
    console.log((idx+1) + '. Severity: ' + i.severity + ' - ' + i.what);
    console.log('   Fix: ' + i.fix);
  });
}
console.log('\nTotal issues:', issues.length);