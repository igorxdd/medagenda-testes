param([switch]$FerramentasInterface)
$ErrorActionPreference='Stop'
$repo=Split-Path $PSScriptRoot -Parent
$runtime=Join-Path $repo '.runtime'
New-Item -ItemType Directory -Path $runtime -Force | Out-Null
function Baixar($url,$arquivo) {
  if (!(Test-Path -LiteralPath $arquivo) -or (Get-Item -LiteralPath $arquivo).Length -eq 0) {
    Invoke-WebRequest -Uri $url -OutFile $arquivo -UseBasicParsing -TimeoutSec 300
  }
}
$node=Join-Path $runtime 'node.exe'
Baixar 'https://nodejs.org/dist/v20.20.2/win-x64/node.exe' $node
$manifesto=(Invoke-WebRequest 'https://nodejs.org/dist/v20.20.2/SHASUMS256.txt' -UseBasicParsing).Content
$linha=($manifesto -split "`n" | Where-Object { $_ -match '\swin-x64/node.exe\s*$' })
if (!$linha) { throw 'Node checksum entry not found.' }
$esperado=($linha.Trim() -split '\s+')[0]
if ((Get-FileHash -LiteralPath $node -Algorithm SHA256).Hash -ne $esperado) { throw 'Invalid Node checksum.' }
$mongoZip=Join-Path $runtime 'mongodb.zip'
Baixar 'https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.24.zip' $mongoZip
$mongoHash=((Invoke-WebRequest 'https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.24.zip.sha256' -UseBasicParsing).Content.Trim() -split '\s+')[0]
if ((Get-FileHash -LiteralPath $mongoZip -Algorithm SHA256).Hash -ne $mongoHash) { throw 'Invalid MongoDB checksum.' }
if (!(Get-ChildItem -LiteralPath (Join-Path $runtime 'mongo') -Filter mongod.exe -Recurse -ErrorAction SilentlyContinue)) {
  Expand-Archive -LiteralPath $mongoZip -DestinationPath (Join-Path $runtime 'mongo') -Force
}
$jmeterZip=Join-Path $runtime 'jmeter.zip'
Baixar 'https://dlcdn.apache.org/jmeter/binaries/apache-jmeter-5.6.3.zip' $jmeterZip
$jmeterHash=((Invoke-WebRequest 'https://downloads.apache.org/jmeter/binaries/apache-jmeter-5.6.3.zip.sha512' -UseBasicParsing).Content.Trim() -split '\s+')[0]
if ((Get-FileHash -LiteralPath $jmeterZip -Algorithm SHA512).Hash -ne $jmeterHash) { throw 'Invalid JMeter checksum.' }
if (!(Test-Path -LiteralPath (Join-Path $runtime 'apache-jmeter-5.6.3/bin/ApacheJMeter.jar'))) { Expand-Archive -LiteralPath $jmeterZip -DestinationPath $runtime -Force }
foreach ($pasta in @('api','web')) {
  Push-Location (Join-Path $repo $pasta)
  try { npm.cmd ci --no-audit --no-fund --ignore-scripts; if ($LASTEXITCODE) { throw "npm ci failed: $pasta" } } finally { Pop-Location }
}
if ($FerramentasInterface) {
  $tools=Join-Path $runtime 'test-tools'
  npm.cmd install --prefix $tools --no-audit --no-fund --ignore-scripts @playwright/test@1.66.0 @axe-core/playwright@4.11.1 pdfjs-dist@5.4.296
  if ($LASTEXITCODE) { throw 'Test tools installation failed.' }
  & $node (Join-Path $tools 'node_modules/playwright/cli.js') install chromium firefox
  if ($LASTEXITCODE) { throw 'Test browsers installation failed.' }
}
Write-Output 'Local tools prepared. Java 21 is required separately for JMeter. Run ./scripts/iniciar-local.ps1.'
