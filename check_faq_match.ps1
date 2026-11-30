$content = Get-Content 'blog/best-free-movie-streaming-sites-2026.html' -Raw

# Extract HTML .faq-q texts
$htmlFaqPattern = '(?s)<h3 class="faq-q">(.*?)</h3>'
$htmlMatches = [System.Text.RegularExpressions.Regex]::Matches($content, $htmlFaqPattern)
$htmlFaqs = @()
for ($i = 0; $i -lt $htmlMatches.Count; $i++) {
    $text = $htmlMatches[$i].Groups[1].Value.Trim()
    $htmlFaqs += $text
    Write-Output "HTML FAQ $($i+1): $text"
}

# Extract JSON-LD FAQPage mainEntity names
$jsonLdPattern = '(?s)<script type="application/ld\+json">(.*?)</script>'
$jsonMatches = [System.Text.RegularExpressions.Regex]::Matches($content, $jsonLdPattern)
$jsonFaqs = @()
if ($jsonMatches.Count -gt 0) {
    $json = $jsonMatches[0].Groups[1].Value.Trim()
    $parsed = $json | ConvertFrom-Json
    if ($parsed.'@graph') {
        foreach ($item in $parsed.'@graph') {
            if ($item.'@type' -eq 'FAQPage') {
                for ($j = 0; $j -lt $item.mainEntity.Count; $j++) {
                    $name = $item.mainEntity[$j].name
                    $jsonFaqs += $name
                    Write-Output "JSON-LD FAQ $($j+1): $name"
                }
            }
        }
    }
}

# Compare
Write-Output ""
Write-Output "=== COMPARISON ==="
Write-Output "HTML FAQ count: $($htmlFaqs.Count)"
Write-Output "JSON-LD FAQ count: $($jsonFaqs.Count)"

if ($htmlFaqs.Count -eq $jsonFaqs.Count) {
    $match = $true
    for ($k = 0; $k -lt $htmlFaqs.Count; $k++) {
        if ($htmlFaqs[$k] -ne $jsonFaqs[$k]) {
            Write-Output "MISMATCH at position $($k+1):"
            Write-Output "  HTML: $($htmlFaqs[$k])"
            Write-Output "  JSON: $($jsonFaqs[$k])"
            $match = $false
        }
    }
    if ($match) {
        Write-Output "ALL FAQs MATCH EXACTLY AND IN SAME ORDER"
    }
} else {
    Write-Output "COUNT MISMATCH"
}