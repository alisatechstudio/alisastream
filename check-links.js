const fs = require('fs');
const path = require('path');
const content = fs.readFileSync('blog/best-free-movie-streaming-sites-2026.html', 'utf8');

// Check all ../ references and verify they target existing files in root
const rootDir = 'd:\\WEBSITES\\GitHub\\Alisa Movies';
const rootFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

// Extract all ../ targets
const rootRegex = /href="(\.\.\/([^"]+))"/g;
let match;
const targets = new Set();

while ((match = rootRegex.exec(content)) !== null) {
  const full = match[1];
  const relative = match[2];
  targets.add(relative);
}

console.log('../ targets found in HTML:');
targets.forEach(t => console.log('  ' + t));

// Verify each target exists
console.log('\\nVerification:');
let allExist = true;
targets.forEach(t => {
  const exists = fs.existsSync(path.join(rootDir, t));
  console.log('  ' + t + ': ' + (exists ? 'EXISTS' : 'MISSING'));
  if (!exists) allExist = false;
});

console.log('\\nAll ../ targets exist:', allExist ? 'YES' : 'NO');

// Also check bare filename hrefs (sibling blog articles)
const bareRegex = /href="([^./][^"]*\.html)"/g;
const bareTargets = [];
while ((match = bareRegex.exec(content)) !== null) {
  bareTargets.push(match[1]);
}
console.log('\\nBare filename anchors:');
const bareSet = new Set(bareTargets);
bareSet.forEach(t => console.log('  ' + t));

// Check root directory for these files
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));
console.log('\\nHTML files in root:');
htmlFiles.forEach(f => console.log('  ' + f));

// Check if bare filenames exist
bareSet.forEach(f => {
  const exists = htmlFiles.includes(f);
  console.log('  ' + f + ': ' + (exists ? 'EXISTS' : 'MISSING'));
});