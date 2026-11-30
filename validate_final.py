import re
import json

with open('d:/WEBSITES/GitHub/Alisa Movies/blog/how-to-stream-4k-movies-free.html', 'r', encoding='utf-8') as f:
    content = f.read()

results = {}

# FAQ block - check for class="faq-category"
results['faq_category'] = 'class="faq-category"' in content or "class='faq-category'" in content
print('FAQ category div present:', results['faq_category'])

# Last Updated check
results['last_updated'] = 'Last Updated: November 30, 2026' in content
print('Last Updated present:', results['last_updated'])

# Word count
bodyText = re.sub(r'<[^>]+>', ' ', content)
bodyText = re.sub(r'\s+', ' ', bodyText).strip()
words = len(bodyText.split())
results['word_count'] = words
print('Approx word count (entire page): ' + str(words))

# Check h1 count
h1Matches = re.findall(r'<h1[^>]*>', content)
results['h1_open_count'] = len(h1Matches)
print('h1 open tags:', len(h1Matches))

# Check exactly one h1
h1Full = re.findall(r'<h1[^>]*>([\s\S]*?)</h1>', content)
results['h1_full_count'] = len(h1Full)
print('Full h1 tags:', len(h1Full))

# Check canonical
canonicalMatch = re.search(r'<link rel="canonical" href="([^"]+)"', content)
if canonicalMatch:
    results['canonical'] = canonicalMatch.group(1)
    print('Canonical:', canonicalMatch.group(1), 'OK' if canonicalMatch.group(1) == 'https://alisastream.site/blog/how-to-stream-4k-movies-free.html' else 'FAIL')
else:
    results['canonical'] = 'NOT FOUND'
    print('Canonical: NOT FOUND')

# Check meta description length
descMatch = re.search(r'<meta name="description" content="([^"]+)"', content)
if descMatch:
    descLen = len(descMatch.group(1))
    results['meta_desc_len'] = descLen
    print('Meta description length: ' + str(descLen) + ' (' + ('OK' if descLen >= 140 and descLen <= 160 else 'FAIL') + ')')
else:
    results['meta_desc_len'] = 0
    print('Meta description: NOT FOUND')

# Check title length
titleMatch = re.search(r'<title>([\s\S]*?)</title>', content)
if titleMatch:
    titleLen = len(titleMatch.group(1).strip())
    results['title_len'] = titleLen
    print('Title length: ' + str(titleLen) + ' (' + ('OK' if titleLen < 65 else 'FAIL - too long') + ')')
else:
    results['title_len'] = 0
    print('Title: NOT FOUND')

# Check ../ href references
rootPages = ['../index.html', '../trending.html', '../top-rated.html', '../genres.html', '../faq.html', '../about.html', '../contact.html', '../privacy.html', '../terms.html', '../cookies.html', '../dmca.html', '../disclaimer.html', '../sitemap.html']
foundRoot = 0
missingRoot = []
hrefMatches = re.findall(r'href="(\.\.\/([^"]+))"', content)
for m in hrefMatches:
    url = m[1]
    if url in rootPages:
        foundRoot += 1
    else:
        missingRoot.append(url)
results['valid_root_links'] = str(foundRoot) + '/' + str(len(hrefMatches))
print('Valid root links: ' + str(foundRoot) + '/' + str(len(hrefMatches)))
if missingRoot:
    print('Missing/mismatched:', missingRoot[:20])

# Check sibling blog articles (no ../ prefix)
siblingHrefs = re.findall(r'href="([^"]+\.html)"(?!.*\.\.\/)', content)
siblingOk = 0
siblingBroken = 0
for m in siblingHrefs:
    url = re.search(r'href="([^"]+)"', m).group(1)
    if not url.startswith('../'):
        siblingOk += 1
    else:
        siblingBroken += 1
print('Sibling .html links without ../: ' + str(siblingOk) + ' OK, ' + str(siblingBroken) + ' broken (start with ../)')

# All hrefs validity
allHrefs = re.findall(r'href="([^"]+)"', content)
validCount = 0
invalidHrefs = []
validRootSet = set(rootPages)
for m in allHrefs:
    url = re.search(r'href="([^"]+)"', m).group(1)
    if url in validRootSet:
        validCount += 1
    elif url.startswith('../') and url not in validRootSet:
        # relative but not valid root - check if blog article
        if '.html' in url and not url.startswith('../.'):
            validCount += 1
        else:
            invalidHrefs.append(url)
    elif not url.startswith('../') and '.html' in url:
        # sibling blog article
        validCount += 1
    elif url.startswith('http') or url.startswith('https'):
        validCount += 1
    elif url == '#':
        validCount += 1
    else:
        invalidHrefs.append(url)
results['valid_links'] = str(validCount) + '/' + str(len(allHrefs))
print('Valid links: ' + str(validCount) + '/' + str(len(allHrefs)))
if invalidHrefs and len(invalidHrefs) < 30:
    print('Invalid hrefs:', invalidHrefs[:30])

# Brand violations
print('\n=== BRAND VIOLATIONS ===')
violations = ['#1', 'guarantee', 'unlimited']
brandIssues = []
for v in violations:
    regex = re.compile(v, 'gi')
    matches = regex.findall(content)
    if matches:
        brandIssues.append(v + ': ' + str(len(matches)) + ' occurrences')
        print('FOUND: ' + v + ' -> ' + str(len(matches)) + ' times')
    else:
        print('NO: ' + v)
results['brand_violations'] = brandIssues

# Piracy links
print('\n=== PIRACY LINKS ===')
piracySites = ['123movies', 'putlocker', 'fmovies', 'gomovies', 'yesmovies']
piracyIssues = []
for site in piracySites:
    linkRegex = re.compile(r'href=[\'"][^\'"]*' + site + r'[^\'"]*[\'"]', 'gi')
    matches = linkRegex.findall(content)
    if matches:
        piracyIssues.append(site + ': ' + str(len(matches)) + ' links')
        print('LINK FOUND: ' + site + ' -> ' + str(len(matches)) + ' times')
    else:
        print('NO: ' + site)
results['piracy_links'] = piracyIssues

# Numbers with units
print('\n=== NUMBERS WITH UNITS ===')
numbers = re.findall(r'\b\d+(?:\.\d+)?\s*(?:Mbps|GB|users?|rating|review|stars?|%|faster|months?|years?)\b', content, re.IGNORECASE)
unique = list(set(numbers))
results['numbers_with_units'] = unique
print('Found ' + str(len(unique)) + ' unique values')
for n in unique:
    print(' ', n)

# Claims
print('\n=== CLAIMS ===')
claims = re.findall(/(?:guaranteed|guarantee|100%|90%|unlimited)/gi, content)
uniqueClaims = list(set(claims))
results['claims'] = uniqueClaims
print('Found ' + str(len(uniqueClaims)) + ' unique values')
for c in uniqueClaims:
    print(' ', c)

# Best claims
print('\n=== BEST CLAIMS ===')
bestMatches = re.findall(r'best\s+(?:site|streaming|place|way|option)', content, re.IGNORECASE)
results['best_claims'] = bestMatches
print('Found ' + str(len(bestMatches)) + ': ' + str(bestMatches[:10]))

# Summary
print('\n=== SUMMARY ===')
blockers = []
majors = []
minors = []

# Meta description length issue
if 'meta_desc_len' in results and (results['meta_desc_len'] < 140 or results['meta_desc_len'] > 160):
    majors.append('Meta description length ' + str(results['meta_desc_len']) + ' is outside 140-160 range')

# Title length OK
if 'title_len' in results and results['title_len'] >= 65:
    majors.append('Title length ' + str(results['title_len']) + ' is >= 65 chars')

# Word count check
if 'word_count' in results:
    if results['word_count'] < 1000:
        minors.append('Word count ' + str(results['word_count']) + ' is below 1,000')
    elif results['word_count'] > 2000:
        minors.append('Word count ' + str(results['word_count']) + ' is above 2,000')
    else:
        print('Word count OK: ' + str(results['word_count']))

# FAQ block
if not results.get('faq_category', False):
    minors.append('FAQ category div not found')

# Last Updated
if not results.get('last_updated', False):
    minors.append('Last Updated: November 30, 2026 not found')

# h1 count
if results.get('h1_full_count', 0) != 1:
    minors.append('Expected exactly 1 h1, found ' + str(results.get('h1_full_count', 0)))

# Canonical
if results.get('canonical') != 'https://alisastream.site/blog/how-to-stream-4k-movies-free.html':
    minors.append('Canonical URL mismatch: ' + str(results.get('canonical')))

# Piracy links
if results.get('piracy_links', []):
    blockers.append('Piracy/link-farm sites found in hrefs')

# Brand violations
if results.get('brand_violations', []):
    blockers.append('Brand violations: ' + ', '.join(results['brand_violations']))

print('Blockers:', blockers)
print('Majors:', majors)
print('Minors:', minors)

# Write results
with open('d:/WEBSITES/GitHub/Alisa Movies/validation_results.json', 'w') as out:
    json.dump(results, out, indent=2)
print('\nResults written to validation_results.json')