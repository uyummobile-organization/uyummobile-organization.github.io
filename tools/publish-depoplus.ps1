<#
DepoPlus intro sayfasina yeni surum yayinlar (GitHub Pages).

  publish-depoplus.ps1 -ApkPath <apk> -Version 26.11.213 -Build 23 [-NotesFile release_notes.txt] [-NoPush]

Yaptiklari:
  1. Site reposunu gunceller (git pull --rebase).
  2. depoplus/latest altindaki eski surumu depoplus/archive/<surum>.<build>/ altina tasir,
     releases.json'da arsive ekler. (Ayni surum+build tekrar yayinlanirsa arsivlenmez, ustune yazilir.)
  3. APK'yi depoplus/latest/uyumsoft_release.apk olarak kopyalar,
     ayni APK'yi iceren depoplus/latest/uyumsoft_release.zip'i olusturur.
  4. releases.json'daki "latest" kaydini yazar. NotesFile verilirse dolu her satir bir surum notu olur.
  5. Commit + push (-NoPush ile sadece yerelde degisir, commit de yapilmaz).
#>
param(
    [Parameter(Mandatory)][string]$ApkPath,
    [Parameter(Mandatory)][string]$Version,
    [Parameter(Mandatory)][int]$Build,
    [string]$NotesFile,
    [string]$Channel = 'test',
    [switch]$NoPush
)

$ErrorActionPreference = 'Stop'

$SiteRepo   = Split-Path -Parent $PSScriptRoot
$AppDir     = Join-Path $SiteRepo 'depoplus'
$LatestDir  = Join-Path $AppDir 'latest'
$ArchiveDir = Join-Path $AppDir 'archive'
$JsonPath   = Join-Path $AppDir 'releases.json'
$ApkName    = 'uyumsoft_release.apk'
$ZipName    = 'uyumsoft_release.zip'

function Invoke-Git {
    & git -C $SiteRepo @args
    if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') basarisiz (kod $LASTEXITCODE)" }
}

if (-not (Test-Path -LiteralPath $ApkPath)) { throw "APK bulunamadi: $ApkPath" }
$ApkPath = (Resolve-Path -LiteralPath $ApkPath).Path

Write-Host "[SITE] DepoPlus $Version build $Build yayinlaniyor -> $SiteRepo"

if (-not $NoPush) { Invoke-Git pull --rebase --autostash }

# --- releases.json oku ---
$data = $null
if (Test-Path -LiteralPath $JsonPath) {
    $data = [System.IO.File]::ReadAllText($JsonPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
}
$archive = @()
if ($data -and $data.archive) { $archive = @($data.archive | Where-Object { $_ }) }
$old = if ($data) { $data.latest } else { $null }

# --- Eski guncel surumu arsive tasi ---
$sameRelease = $old -and ($old.version -eq $Version) -and ([int]$old.build -eq $Build)
if ($old -and $old.version -and -not $sameRelease) {
    $folder  = "$($old.version).$($old.build)"
    $destDir = Join-Path $ArchiveDir $folder
    $files   = [ordered]@{}
    foreach ($kind in 'apk', 'zip') {
        $name = if ($kind -eq 'apk') { $ApkName } else { $ZipName }
        $src  = Join-Path $LatestDir $name
        if (Test-Path -LiteralPath $src) {
            New-Item -ItemType Directory -Force -Path $destDir | Out-Null
            Move-Item -LiteralPath $src -Destination (Join-Path $destDir $name) -Force
            $files[$kind] = "archive/$folder/$name"
        }
    }
    # Dosyasi olmayan (hic yayinlanmamis) kayit arsive eklenmez.
    if ($files.Count -gt 0) {
        $entry = [ordered]@{
            version = $old.version
            build   = [int]$old.build
            date    = $old.date
            sizeMB  = $old.sizeMB
            files   = $files
            notes   = @($old.notes | Where-Object { $_ })
        }
        $archive = @($entry) + @($archive | Where-Object { -not ($_.version -eq $old.version -and [int]$_.build -eq [int]$old.build) })
        Write-Host "[SITE] Arsivlendi: $folder"
    }
}

# --- Yeni surumu latest'e koy ---
New-Item -ItemType Directory -Force -Path $LatestDir | Out-Null
$latestApk = Join-Path $LatestDir $ApkName
$latestZip = Join-Path $LatestDir $ZipName
Copy-Item -LiteralPath $ApkPath -Destination $latestApk -Force
if (Test-Path -LiteralPath $latestZip) { Remove-Item -LiteralPath $latestZip -Force }
Compress-Archive -LiteralPath $latestApk -DestinationPath $latestZip -CompressionLevel Optimal

$notes = @()
if ($NotesFile -and (Test-Path -LiteralPath $NotesFile)) {
    $notes = @([System.IO.File]::ReadAllLines((Resolve-Path -LiteralPath $NotesFile).Path, [System.Text.Encoding]::UTF8) |
        ForEach-Object { ($_ -replace '^\s*[-*]\s*', '').Trim() } | Where-Object { $_ })
}

$out = [ordered]@{
    app     = 'DepoPlus'
    latest  = [ordered]@{
        version = $Version
        build   = $Build
        date    = (Get-Date -Format 'yyyy-MM-dd')
        channel = $Channel
        sizeMB  = [math]::Round((Get-Item -LiteralPath $latestApk).Length / 1MB, 1)
        files   = [ordered]@{ apk = "latest/$ApkName"; zip = "latest/$ZipName" }
        notes   = $notes
    }
    archive = $archive
}

$json = ConvertTo-Json -InputObject $out -Depth 10
[System.IO.File]::WriteAllText($JsonPath, $json + "`n", (New-Object System.Text.UTF8Encoding($false)))
Write-Host "[SITE] releases.json guncellendi."

if ($NoPush) {
    Write-Host '[SITE] -NoPush: commit/push yapilmadi.' -ForegroundColor Yellow
    return
}

Invoke-Git add -A -- depoplus
& git -C $SiteRepo diff --cached --quiet
if ($LASTEXITCODE -eq 0) { Write-Host '[SITE] Degisiklik yok, commit atlandi.'; return }
Invoke-Git commit -m "DepoPlus $Version build $Build yayinlandi"
Invoke-Git push
Write-Host "[SITE] Push edildi: https://uyummobile-organization.github.io/depoplus/" -ForegroundColor Green
