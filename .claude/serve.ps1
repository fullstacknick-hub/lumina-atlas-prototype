# Serves the prototype on this computer only, for the built-in browser.
param([int]$Port = 4173)
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$types = @{ '.html'='text/html; charset=utf-8'; '.webp'='image/webp'; '.png'='image/png'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.txt'='text/plain; charset=utf-8' }
$l = [System.Net.HttpListener]::new(); $l.Prefixes.Add("http://localhost:$Port/"); $l.Start()
Write-Output "Serving $root on http://localhost:$Port/"
while ($l.IsListening) {
  $c = $l.GetContext()
  try {
    $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/'); if (-not $p) { $p = 'index.html' }
    $f = [IO.Path]::GetFullPath((Join-Path $root $p)); $t = $types[[IO.Path]::GetExtension($f).ToLower()]
    if ($t -and $f.StartsWith($root + '\') -and [IO.File]::Exists($f)) {
      $b = [IO.File]::ReadAllBytes($f); $c.Response.ContentType = $t; $img = $t -like 'image/*'; $c.Response.Headers['Cache-Control'] = $(if ($img) { 'public, max-age=3600' } else { 'no-cache' })
      $c.Response.ContentLength64 = $b.Length; if ($c.Request.HttpMethod -ne 'HEAD') { $c.Response.OutputStream.Write($b, 0, $b.Length) }
    } else { $c.Response.StatusCode = 404 }
  } catch { } finally { try { $c.Response.Close() } catch { } }
}
