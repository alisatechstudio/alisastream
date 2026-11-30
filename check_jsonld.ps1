$content = Get-Content 'blog/best-free-movie-streaming-sites-2026.html' -Raw
$parts = $content -split 'application/ld\+json'
foreach ($p in $parts) {
    if ($p -match '(?s)\{.*\}') {
        $json = $Matches[0]
        try {
            $parsed = $json | ConvertFrom-Json
            Write-Output "PARSED OK"
            if ($parsed.'@graph') {
                foreach ($item in $parsed.'@graph') {
                    if ($item.'@type' -eq 'BreadcrumbList') {
                        $count = ($item.itemListElement | Measure-Object).Count
                        Write-Output "BreadcrumbList items: $count"
                    }
                }
            }
        } catch {
            Write-Output "PARSE FAILED: $_"
        }
    }
}