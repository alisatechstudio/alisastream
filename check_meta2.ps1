$content = Get-Content 'blog/best-free-movie-streaming-sites-2026.html' -Raw

$ts = [regex]::Match($content, '<title>(.*?)</title>', 'Singleline')
Write-Output "TITLE: $($ts.Groups[1].Value)"
Write-Output "Title length: $($ts.Groups[1].Value.Length) (limit 65)"

$ds = [regex]::Match($content, '<meta name="description" content="(.*?)"\s*/>', 'Singleline')
Write-Output "DESC: $($ds.Groups[1].Value)"
Write-Output "Desc length: $($ds.Groups[1].Value.Length) (range 140-160)"

$h1count = ([regex]::Matches($content, '<h1[\s>]')).Count
Write-Output "H1 count: $h1count"

$h2s = [regex]::Matches($content, '<h2[^>]*>(.*?)</h2>', 'Singleline')
Write-Output "--- H2s ---"
for ($i = 0; $i -lt $h2s.Count; $i++) { Write-Output "  $($i+1): $($h2s[$i].Groups[1].Value)" }

$lastUpdated = $content -match 'Last Updated: November 30, 2026'
Write-Output "Last Updated line present: $lastUpdated"

$tables = ([regex]::Matches($content, '<table')).Count
Write-Output "Tables: $tables"

# Word count of body copy: strip head/scripts, tags, tags content
$body = [regex]::Match($content, '(?s)<body>(.*?)<footer').Groups[1].Value
$body = $body -replace '(?s)<style.*?</style>', ''
$body = $body -replace '(?s)<script.*?</script>', ''
$body = $body -replace '(?s)<!--.*?-->', ''
$body = $body -replace '<[^>]+>', ' '
$words = $body -split '\s+' | Where-Object { $_ -ne '' }
Write-Output "Body word count: $($words.Count)"