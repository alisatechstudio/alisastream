$content = Get-Content 'blog/best-free-movie-streaming-sites-2026.html' -Raw

# Find all script tags with application/ld+json
$pattern = '(?s)<script type="application/ld\+json">(.*?)</script>'
$matches = [System.Text.RegularExpressions.Regex]::Matches($content, $pattern)

Write-Output "Found $($matches.Count) JSON-LD blocks"

for ($i = 0; $i -lt $matches.Count; $i++) {
    $json = $matches[$i].Groups[1].Value.Trim()
    Write-Output "--- Block $($i+1) ---"
    Write-Output "Length: $($json.Length) chars"
    try {
        $parsed = $json | ConvertFrom-Json
        Write-Output "PARSED OK"
        if ($parsed.'@graph') {
            foreach ($item in $parsed.'@graph') {
                $types = @($item.'@type')
                Write-Output "  Type: $($types -join ', ')"
                if ($item.'@type' -eq 'BreadcrumbList') {
                    $count = ($item.itemListElement | Measure-Object).Count
                    Write-Output "  BreadcrumbList items: $count"
                }
                if ($item.'@type' -eq 'ItemList') {
                    $count = ($item.itemListElement | Measure-Object).Count
                    Write-Output "  ItemList items: $count"
                }
                if ($item.'@type' -eq 'FAQPage') {
                    $count = ($item.mainEntity | Measure-Object).Count
                    Write-Output "  FAQPage questions: $count"
                }
                if ($item.'@type' -eq 'Article') {
                    Write-Output "  Article headline: $($item.headline)"
                    Write-Output "  Article author: $($item.author.name)"
                    Write-Output "  Article publisher: $($item.publisher.name)"
                    Write-Output "  datePublished: $($item.datePublished)"
                    Write-Output "  dateModified: $($item.dateModified)"
                }
            }
        }
    } catch {
        Write-Output "PARSE FAILED: $_"
        Write-Output "First 200 chars: $($json.Substring(0, [Math]::Min(200, $json.Length)))"
    }
}