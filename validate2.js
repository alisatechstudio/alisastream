const fs = require('fs');
const path = require('path');

const filePath = 'd:/WEBSITES/GitHub/Alisa Movies/blog/how-to-stream-4k-movies-free.html';
const content = fs.readFileSync(filePath, 'utf8');

const results = {};

// 1. JSON-LD extraction - already validated earlier, but let's re-check
console.log('=== 1. JSON-LD VALIDATION ===');
const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
let ldMatch;
let blockIndex = 0;
const blockIssues = [];
while ((ldMatch = ldRegex.exec(content)) !== null) {
  blockIndex++;
  const jsonText = ldMatch[1].trim();
  try {
    const data = JSON.parse(jsonText);
    const graph = data['@graph'] || [data];
    for (const node of graph) {
      const type = node['@type'];
      if (type === 'BreadcrumbList') {
        console.log('  BreadcrumbList items:', node.itemListElement ? node.itemListElement.length : 0);
        if (node.itemListElement && node.itemListElement.length !== 3) {
          blockIssues.push('BreadcrumbList has ' + node.itemListElement.length + ' items, expected 3');
        }
      }
      if (type === 'HowTo') {
        console.log('  HowTo name:', node.name, '| steps:', node.step ? node.step.length : 0);
        if (!node.name) blockIssues.push('HowTo missing name');
        if (!node.description) blockIssues.push('HowTo missing description');
        if (!node.step || node.step.length !== 6) blockIssues.push('HowTo step count: ' + (node.step ? node.step.length : 0) + ', expected 6');
        (node.step || []).forEach(s => {
          if (!s.position) blockIssues.push('HowToStep missing position');
          if (!s.name) blockIssues.push('HowToStep missing name');
          if (!s.text) blockIssues.push('HowToStep missing text');
        });
      }
      if (type === 'Article' || type === 'BlogPosting') {
        const required = ['headline', 'author', 'publisher', 'datePublished', 'dateModified'];
        for (const f of required) {
          if (!node[f]) {
            blockIssues.push(type + ' missing field: ' + f);
          }
        }
        console.log('  Article/BlogPosting fields: ' + required.map(f => node[f] ? f + ':Y' : f + ':N').join(', '));
      }
      if (type === 'FAQPage') {
        console.log('  FAQPage questions:', node.mainEntity ? node.mainEntity.length : 0);
        if (node.mainEntity && node.mainEntity.length !== 4) {
          blockIssues.push('FAQPage has ' + node.mainEntity.length + ' questions, expected 4');
        }
      }
    }
    console.log('  Block ' + blockIndex + ': parsed OK');
  } catch (e) {
    blockIssues.push('Block ' + blockIndex + ' parse error: ' + e.message);
    console.log('  Block ' + blockIndex + ': PARSE ERROR - ' + e.message);
  }
}
results['ld_block_issues'] = blockIssues;

// 2. FAQ 1:1 match
console.log('\n=== 2. FAQ 1:1 MATCH ===');
const faqQRegex = /class="faq-q">([^<]+)</g;
const htmlQuestions = [];
let qMatch;
while ((qMatch = faqQRegex.exec(content)) !== null) {
  htmlQuestions.push(qMatch[1].trim());
}
console.log('HTML .faq-q texts:');
htmlQuestions.forEach((q, i) => console.log('  ' + (i + 1) + '. ' + q));

// Get JSON-LD FAQPage mainEntity names
const ldBlocks = [];
while ((ldMatch = ldRegex.exec(content)) !== null) {
  ldBlocks.push(ldMatch[1].trim());
}
const jsonQuestions = [];
for (const block of ldBlocks) {
  try {
    const data = JSON.parse(block);
    const graph = data['@graph'] || [data];
    for (const node of graph) {
      if (node['@type'] === 'FAQPage' && node.mainEntity) {
        node.mainEntity.forEach(q => jsonQuestions.push(q.name.trim()));
      }
    }
  } catch (e) {}
}
console.log('JSON-LD FAQPage mainEntity names:');
jsonQuestions.forEach((q, i) => console.log('  ' + (i + 1) + '. ' + q));

const faqMatch = htmlQuestions.length === jsonQuestions.length &&
  htmlQuestions.every((q, i) => q === jsonQuestions[i]);
console.log('FAQ 1:1 match:', faqMatch ? 'YES' : 'NO');
results['faq_1to1'] = faqMatch;

// 5. Brand violations
console.log('\n=== 5. BRAND VIOLATIONS ===');
const brandTerms = ['\u00231', 'guarantee', 'unlimited', 'best'];
const brandIssues = [];
for (const term of brandTerms) {
  const regex = new RegExp(term, 'gi');
  const matches = content.match(regex);
  if (matches) {
    console.log('FOUND "' + term + '": ' + matches.length + ' times');
    // Show context
    const allIndices = [];
    let mm;
    const findRegex = new RegExp(term, 'gi');
    while ((mm = findRegex.exec(content)) !== null) {
      allIndices.push(mm.index);
    }
    allIndices.slice(0, 5).forEach(idx => {
      const ctx = content.substring(Math.max(0, idx - 40), Math.min(content.length, idx + term.length + 40));
      console.log('  ...' + ctx + '...');
    });
    brandIssues.push(term + ': ' + matches.length);
  }
}
// Also check "best" more carefully - find all "best" occurrences
const bestRegex = /\bbest\b/gi;
const bestMatches = content.match(bestRegex);
if (bestMatches) {
  console.log('"best" occurrences:', bestMatches.length);
  let bestCtx;
  while ((bestCtx = bestRegex.exec(content)) !== null) {
    const ctx = content.substring(Math.max(0, bestCtx.index - 50), Math.min(content.length, bestCtx.index + 100));
    console.log('  ...' + ctx + '...');
  }
}
results['brand_issues'] = brandIssues;

// Piracy links
console.log('\n=== PIRACY LINKS ===');
const piracySites = ['123movies', 'putlocker', 'fmovies', 'gomovies', 'yesmovies', 'solarmovie', 'watchseries', 'soap2day'];
let piracyFound = false;
for (const site of piracySites) {
  // Check in href
  const hrefRegex = new RegExp('href=["\']?[^"\']*' + site + '[^"\']*["\']?', 'gi');
  const hrefMatches = content.match(hrefRegex);
  if (hrefMatches) {
    console.log('PIRACY LINK in href: ' + site + ' -> ' + hrefMatches.length);
    piracyFound = true;
  }
  // Check in text
  const textRegex = new RegExp(site, 'gi');
  const textMatches = content.match(textRegex);
  if (textMatches) {
    console.log('Mentioned in text: ' + site + ' -> ' + textMatches.length + ' times');
    let tm;
    while ((tm = textRegex.exec(content)) !== null) {
      const ctx = content.substring(Math.max(0, tm.index - 60), Math.min(content.length, tm.index + 80));
      console.log('  ...' + ctx + '...');
    }
    piracyFound = true;
  }
}
if (!piracyFound) console.log('No piracy links found');
results['piracy_found'] = piracyFound;

// 6. Facts - check numbers against fact sheet
console.log('\n=== 6. FACTS CHECK ===');
// Check for invented stats
const statPatterns = [
  /\b\d+\s*(?:million|billion|thousand)\s*(?:users?|members?|visitors?|views?)/gi,
  /\b\d+\s*%?\s*(?:faster|better|improved)/gi,
  /\brate(d)?\b[^.]*\b\d+(\.\d+)?/gi,
  /\buser\s*count/gi,
  /\b\d+\s*streams?\b/gi,
];
const statIssues = [];
for (const pattern of statPatterns) {
  const matches = content.match(pattern);
  if (matches) {
    matches.forEach(m => {
      statIssues.push(m);
      console.log('STAT CLAIM FOUND: ' + m);
    });
  }
}
if (statIssues.length === 0) console.log('No invented stats found');
results['stat_issues'] = statIssues;

// Check specific claims about servers
// "5 backup servers" - correct per fact sheet
// "VidLink HD, AutoEmbed Fast, VidSrc Multi-Audio, SuperEmbed Global, Embed.su"
const serverNames = ['VidLink', 'AutoEmbed', 'VidSrc', 'SuperEmbed', 'Embed.su'];
for (const s of serverNames) {
  const found = content.includes(s);
  console.log('Server ' + s + ': ' + (found ? 'mentioned' : 'not mentioned'));
}

// Check Mbps numbers
const mbpsRegex = /\b\d+(\.\d+)?\s*Mbps\b/g;
const mbpsMatches = content.match(mbpsRegex) || [];
console.log('Mbps mentions: ' + JSON.stringify(mbpsMatches));
results['mbps_mentions'] = mbpsMatches;

// 7. Meta/structure
console.log('\n=== 7. META/STRUCTURE ===');
const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/);
if (titleMatch) {
  const title = titleMatch[1].trim();
  const len = title.length;
  console.log('Title: "' + title + '" (' + len + ' chars)', len < 65 ? 'OK' : 'FAIL - too long');
  results['title_len'] = len;
} else {
  console.log('No <title> found');
}

const descMatch = content.match(/<meta name="description" content="([^"]+)"/);
if (descMatch) {
  const desc = descMatch[1];
  const len = desc.length;
  console.log('Meta description length: ' + len + (descLen >= 140 && descLen <= 160 ? ' OK' : ' FAIL - wrong length'));
  results['meta_desc_len'] = len;
} else {
  console.log('No meta description found');
}

const h1Count = (content.match(/<h1[^>]*>/g) || []).length;
console.log('h1 count: ' + h1Count + (h1Count === 1 ? ' OK' : ' FAIL'));
results['h1_count'] = h1Count;

const canonMatch = content.match(/<link rel="canonical" href="([^"]+)"/);
if (canonMatch) {
  const canonical = canonMatch[1];
  const ok = canonical === 'https://alisastream.site/blog/how-to-stream-4k-movies-free.html';
  console.log('Canonical: ' + canonical + (ok ? ' OK' : ' FAIL'));
  results['canonical_ok'] = ok;
} else {
  console.log('No canonical found');
}

// Check relative hrefs
console.log('\n=== RELATIVE LINKS ===');
const rootPages = [
  '../index.html', '../trending.html', '../top-rated.html', '../genres.html',
  '../faq.html', '../about.html', '../contact.html', '../privacy.html',
  '../terms.html', '../cookies.html', '../dmca.html', '../disclaimer.html', '../sitemap.html'
];
const rootDir = 'd:/WEBSITES/GitHub/Alisa Movies/';
const rootListing = fs.readdirSync(rootDir);
console.log('Root directory files:', rootListing.join(', '));

const allHrefs = [];
const allSrcs = [];
const hrefRegex = /href="([^"]+)"/g;
let hm;
while ((hm = hrefRegex.exec(content)) !== null) allHrefs.push(hm[1]);
const srcRegex = /src="([^"]+)"/g;
let sm;
while ((sm = srcRegex.exec(content)) !== null) allSrcs.push(sm[1]);

const allLinks = [...allHrefs, ...allSrcs];
const validLinks = [];
const brokenLinks = [];
for (const link of allLinks) {
  const isExternal = link.startsWith('http') || link.startsWith('https') || link.startsWith('//');
  const isAnchor = link.startsWith('#');
  const isDataURI = link.startsWith('data:');
  const isMailto = link.startsWith('mailto:');

  if (isExternal || isAnchor || isDataURI || isMailto) {
    validLinks.push({ link, status: 'external/anchor' });
  } else if (link.startsWith('../')) {
    // Relative to root - check if file exists
    const target = path.join(rootDir, link.replace('../', ''));
    if (fs.existsSync(target)) {
      validLinks.push({ link, status: 'exists' });
    } else {
      brokenLinks.push({ link, status: 'missing file: ' + target });
    }
  } else if (link.includes('.html')) {
    // Sibling blog article - check if in blog dir
    const blogDir = 'd:/WEBSITES/GitHub/Alisa Movies/blog/';
    const target = path.join(blogDir, link);
    if (fs.existsSync(target)) {
      validLinks.push({ link, status: 'blog sibling exists' });
    } else {
      brokenLinks.push({ link, status: 'sibling missing: ' + target });
    }
  } else {
    // Check if it's a valid root asset
    const target = path.join(rootDir, link);
    if (fs.existsSync(target)) {
      validLinks.push({ link, status: 'exists' });
    } else {
      brokenLinks.push({ link, status: 'missing: ' + target });
    }
  }
}
console.log('Total links: ' + allLinks.length + ', valid: ' + validLinks.length + ', broken: ' + brokenLinks.length);
if (brokenLinks.length > 0) {
  brokenLinks.forEach(b => console.log('BROKEN: ' + b.link + ' (' + b.status + ')'));
}
results['broken_links'] = brokenLinks;

// 8. Extractability
console.log('\n=== 8. EXTRACTABILITY ===');
// TL;DR in first content paragraph
const firstP = content.match(/<p>([\s\S]*?)<\/p>/);
if (firstP) {
  const fp = firstP[1].toLowerCase();
  const hasTldr = ['tl;dr', 'in short', 'basically', 'here\'s the'].some(kw => fp.includes(kw));
  console.log('First paragraph starts with TL;DR:', hasTldr);
  console.log('First para: ' + firstP[1].substring(0, 120) + '...');
  results['tldr_in_first_para'] = hasTldr;
}

// At least 4 question-shaped H2s
const h2Regex = /<h2[^>]*>([^<]+)<\/h2>/g;
const h2Titles = [];
let h2m;
while ((h2m = h2Regex.exec(content)) !== null) {
  h2Titles.push(h2m[1].trim());
}
const questionH2s = h2Titles.filter(t => t.includes('?') || t.toLowerCase().includes('why') || t.toLowerCase().includes('how') || t.toLowerCase().includes('what') || t.toLowerCase().includes('which') || t.toLowerCase().includes('when'));
console.log('H2 count: ' + h2Titles.length);
console.log('H2s: ' + h2Titles.join(', '));
console.log('Question-shaped H2s: ' + questionH2s.length + ' (need >= 4)');
results['question_h2s'] = questionH2s.length;
results['all_h2s'] = h2Titles;

// At least one table
const tableCount = (content.match(/<table[\s\S]*?<\/table>/g) || []).length;
console.log('Tables: ' + tableCount + (tableCount >= 1 ? ' OK' : ' FAIL'));
results['table_count'] = tableCount;

// FAQ block present
const faqBlockPresent = content.includes('faq-item') || content.includes('faq-category');
console.log('FAQ block present:', faqBlockPresent);
results['faq_block_present'] = faqBlockPresent;

// "Last Updated: November 30, 2026" shown
const lastUpdatedShown = content.includes('Last Updated: November 30, 2026');
console.log('Last Updated shown:', lastUpdatedShown);
results['last_updated_shown'] = lastUpdatedShown;

// 9. Word count
console.log('\n=== 9. WORD COUNT ===');
// Get body copy only - strip head, scripts, style
const bodyContent = content.match(/<body[\s\S]*?<\/body>/);
if (bodyContent) {
  const bodyText = bodyContent[0]
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = bodyText.split(/\s+/).length;
  console.log('Body word count: ' + wordCount + ' (target ~1000-2000)');
  results['body_word_count'] = wordCount;
}

// Also get the JSON-LD Article description to compare with fact sheet
console.log('\n=== FACT SHEET CROSS-CHECK ===');
// "up to 5 backup servers" - check
if (content.includes('five backup servers') || content.includes('5 backup servers')) {
  console.log('Five servers claim: mentioned (correct per fact sheet)');
}
// "40+ languages" - not in fact sheet context, but not claimed here
// Check if "guaranteed" or "unlimited" anywhere
if (content.includes('guarantee') || content.includes('guaranteed')) {
  console.log('GUARANTEE CLAIM FOUND - VIOLATION');
}

// Write results
fs.writeFileSync('d:/WEBSITES/GitHub/Alisa Movies/validation_results.json', JSON.stringify(results, null, 2));
console.log('\nDone. Results written.');