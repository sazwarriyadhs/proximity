$accountFile = ".\src\components\account-status.tsx"
$homeFile = ".\src\app\page.tsx"

# Ganti logo PW pada komponen akun
$content = Get-Content $accountFile -Raw

if ($content -notmatch 'from "next/image"') {
    $content = 'import Image from "next/image";' + "`r`n" + $content
}

$content = $content.Replace(
    '<div className="account-symbol">PW</div>',
    '<div className="account-symbol"><Image src="/branding/proximity-wifi-logo-square.png" alt="PROXIMITY WIFI" width={88} height={88} priority /></div>'
)

Set-Content $accountFile $content -Encoding UTF8

# Ganti logo PW pada halaman Home
$content = Get-Content $homeFile -Raw

if ($content -notmatch 'from "next/image"') {
    $content = 'import Image from "next/image";' + "`r`n" + $content
}

$content = $content.Replace(
    '<strong>PW</strong>',
    '<Image src="/branding/proximity-wifi-logo-square.png" alt="PROXIMITY WIFI" width={44} height={44} priority />'
)

Set-Content $homeFile $content -Encoding UTF8

Write-Host "`nLogo PROXIMITY WIFI berhasil diterapkan pada kedua komponen." -ForegroundColor Green
