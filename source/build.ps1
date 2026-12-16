# PowerShell port of build.py for machines without Python.
# Rebuilds ../index.html from the files in this folder, photo table included (ph.json + lqip.json).
param([string]$Out = (Join-Path $PSScriptRoot '..\index.html'))
$ErrorActionPreference = 'Stop'
$enc = New-Object System.Text.UTF8Encoding $false
function Read-Src($n) { [IO.File]::ReadAllText((Join-Path $PSScriptRoot $n), $enc) }

# every language must have the same number of words in each group as the English keys
$n = 0; $want = @(); $at = 0
foreach ($l in (Read-Src 'lang-data.js') -split "`n") {
 if ($l -match '^const TK|^.?[a-zA-Z-]+.?:\[\s*$') { $n++; $at = 0; $name = $l.Trim() }
 elseif ($l -match "^'.*\|") { $c = $l.Split('|').Count; if ($n -eq 1) { $want += $c } elseif ($c -ne $want[$at]) { throw "lang-data.js: $name group $($at + 1) has $c entries, expected $($want[$at])" }; $at++ }
}

# lang/*.txt: one topic per file, English first, then one line per language with the same number of entries.
# New files need en, zh-Hans, zh-Hant and ja; the other 16 languages are optional and fall back to English
$need = 'en','zh-Hans','zh-Hant','ja'
$tx = foreach ($f in (Get-ChildItem (Join-Path $PSScriptRoot 'lang') -Filter *.txt | Sort-Object Name)) {
 $L = @([IO.File]::ReadAllText($f.FullName, $enc).Trim() -split "\r?\n"); $c = $L[0].Split('|').Count; $h = [regex]::Matches($L[0], '#|\{\}').Count
 $ids = @($L | ForEach-Object { $_.Split('|')[0] }); $miss = @($need | Where-Object { $ids -cnotcontains $_ })
 if ($miss.Count -or $ids[0] -ne 'en' -or @($ids | Select-Object -Unique).Count -ne $ids.Count) { throw "lang/$($f.Name): missing $($miss -join ', '), or a language is listed twice" }
 foreach ($x in $L) { if ($x.Split('|').Count -ne $c -or [regex]::Matches($x, '#|\{\}').Count -ne $h) { throw "lang/$($f.Name): $($x.Split('|')[0]) does not match the English line" } }
 '`' + (($L -join "`n").Replace('\', '\\').Replace('`', '\`').Replace('${', '\${')) + '`'
}
$tx = "const TX=[`n" + ($tx -join ",`n") + "];`n"

$s = Read-Src 'index.src.html'
# the photo table: credits from ph.json, the tiny placeholder from lqip.json, and a check that the pictures exist
$lq = Read-Src 'lqip.json' | ConvertFrom-Json
$rows = foreach ($p in (Read-Src 'ph.json' | ConvertFrom-Json).PSObject.Properties) {
 foreach ($d in 'l', 's') { if (-not (Test-Path (Join-Path $PSScriptRoot "..\img\$d\$($p.Name).webp"))) { throw "img/$d/$($p.Name).webp is missing: run photos.ps1 -Only $($p.Name)" } }
 $o = [ordered]@{}; foreach ($q in $p.Value.PSObject.Properties) { if ($q.Name -notin 'pid', 'ar') { $o[$q.Name] = $q.Value } }
 if ($lq.($p.Name)) { $o.q = $lq.($p.Name) }
 '"' + $p.Name + '":' + (New-Object PSObject -Property $o | ConvertTo-Json -Compress)
}
$photos = 'const PH={' + ($rows -join ",`n") + '};'

$scr = $tx + (@('lang-data.js', 'lang.js', 'world-data.js', 'map.js', 'data2.js', 'paper-shaders.js', 'lumen.js', 'screens1.js', 'screens2.js', 'screens3.js', 'screens4.js', 'screens5.js', 'world.js', 'routes.js', 'reports.js', 'community.js', 'vault.js', 'quiet.js', 'agent.js', 'island.js', 'send.js') | ForEach-Object { (Read-Src $_) + "`n" }) -join ''
$s = $s.Replace('/*ICONS*/', (Read-Src 'icons.js')).Replace('/*PHOTOS*/', $photos)
$s = $s.Replace('/*SCREENS*/', $scr).Replace('/*ACTIONS*/', (Read-Src 'actions.js'))
$s = $s.Replace('/*SCREENSCSS*/', (Read-Src 'screens.css') + "`n" + (Read-Src 'features.css') + "`n" + (Read-Src 'living.css') + "`n" + (Read-Src 'light.css'))
$s = $s.Replace('/*MOTIONCSS*/', (Read-Src 'motion.css')).Replace('/*MOTION*/', (Read-Src 'motion.js'))
[IO.File]::WriteAllText($Out, $s, $enc)
Write-Output $s.Length
