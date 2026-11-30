import re
import json

with open('d:/WEBSITES/GitHub/Alisa Movies/blog/how-to-stream-4k-movies-free.html', 'r', encoding='utf-8') as f:
    content = f.read()

results = {}

# Brand violations
print('=== BRAND VIOLATIONS ===')
violations = ['#1', 'guarantee', 'unlimited']
brand_issues = []
for v in violations:
    regex = re.compile(v, 'gi')
    matches = regex.findall(content)
    if matches:
        brand_issues.append(f"{v}: {len(matches)} occurrences")
        print(f'FOUND: {v} -> {len(matches)} times: {matches[:3]}')
    else:
        print(f'NO: {v}')

results['brand_violations'] = brand_issues

# Piracy links
print('\n=== PIRACY LINKS ===')
piracy_issues = []
piracySites = ['123movies', 'putlocker', 'fmovies', 'gomovies', 'yesmovies']
for site in piracySites:
    linkRegex = re.compile(r'href=[\'"][^\'"]*' + site + r'[^\'"]*[\'"]', 'gi')
    matches = regex.findall(linkRegex, content)
    # Actually re.findall doesn't work with regex variable this way, let me fix
    matches = re.findall(linkRegex, content)
    if matches:
        piracy_issues.append(f"{site}: {len(matches)} links")
        print(f'LINK FOUND: {site} -> {matches[:3]}')
    else:
        print(f'NO: {site}')

results['piracy_links'] = piracy_issues

# Numbers with units
print('\n=== NUMBERS WITH UNITS ===')
numbers = re.findall(r'\b\d+(?:\.\d+)?\s*(?:Mbps|GB|users?|rating|review|stars?|%|faster|months?|years?)\b', content, re.IGNORECASE)
unique = list(set(numbers))
print(f'Found {len(unique)} unique values')
for n in unique[:20]:
    print(' ', n)

results['numbers_with_units'] = unique

# Claims
print('\n=== CLAIMS ===')
claims = re.findall(/(?:guaranteed|guarantee|100%|90%|unlimited)/gi, content)
uniqueClaims = list(set(claims))
print(f'Found {len(uniqueClaims)} unique values')
for c in uniqueClaims:
    print(' ', c)

results['claims'] = uniqueClaims

# Best claims
print('\n=== BEST CLAIMS ===')
bestMatches = re.findall(r'best\s+(?:site|streaming|place|way|option)', content, re.IGNORECASE)
print(f'Found {len(bestMatches)}: {bestMatches[:10]}')

results['best_claims'] = bestMatches

# First paragraph
print('\n=== FIRST PARAGRAPH ===')
firstP = re.search(r'<p>([\s\S]*?)</p>', content)
if firstP:
    print('First paragraph:', firstP.group(1)[:200])
    # Check if TL;DR style summary is in first para
    firstParaLower = firstP.group(1).lower()
    has_tldr = any(kw in firstParaLower for kw in ['tl;dr', 'summary', 'in short', 'basically'])
    print('Has TL;DR summary:', has_tldr)
else:
    print('No first paragraph found')

results['first_paragraph'] = firstP.group(1)[:200] if firstP else 'N/A'

# H2 count
print('\n=== H2 COUNT ===')
h2s = re.findall(r'<h2[^>]*>([\s\S]*?)</h2>', content)
print(f'H2 count: {len(h2s)}')
for i, h2 in enumerate(h2s):
    title = re.search('>([^<]+)<', h2)
    if title:
        print(f'  H2 {i+1}: {title.group(1)}')

results['h2_count'] = len(h2s)
results['h2_titles'] = [re.search('>([^<]+)<', h2).group(1) for i, h2 in enumerate(h2s) if re.search('>([^<]+)<', h2)]

# Tables
print('\n=== TABLES ===')
tables = re.findall(r'<table[\s\S]*?</table>', content)
print(f'Tables: {len(tables)}')

results['tables'] = len(tables)

# FAQ block
print('\n=== FAQ BLOCK ===')
faqDiv = 'faq-category' in content or '<div class=\"faq/' in content
print(f'FAQ category div: {faqDiv}')
lastUpdated = 'Last Updated: November 30, 2026' in content
print(f'Last Updated: {lastUpdated}')

results['faq_block'] = faqDiv
results['last_updated'] = lastUpdated

# Word count
print('\n=== WORD COUNT ===')
bodyText = re.sub(r'<[^>]+>', ' ', content)
bodyText = re.sub(r'\s+', ' ', bodyText).strip()
words = len(bodyText.split())
print(f'Approx word count (entire page): {words}')

results['word_count'] = words

# Summary of issues
print('\n=== SUMMARY ===')
blockers = []
majors = []
minors = []

# Check meta description length
descMatch = content.match('<meta name=\"description\" content=\"([^\"]+)\"'  );
descLen = 176; // from earlier check

# Write results to JSON
with open('d:/WEBSITES/GitHub/Alisa Movies/validation_results.json', 'w') as out:
    json.dump(results, out, indent=2)

print('\\nResults written to validation_results.json')