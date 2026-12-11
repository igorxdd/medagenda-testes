param([switch]$RestaurarDados)
$ErrorActionPreference = 'Stop'
$repo = Split-Path $PSScriptRoot -Parent
$runtime = Join-Path $repo '.runtime'
$node = Join-Path $runtime 'node.exe'
$mongo = Get-ChildItem -LiteralPath (Join-Path $runtime 'mongo') -Filter mongod.exe -Recurse | Select-Object -First 1 -ExpandProperty FullName
if (!(Test-Path -LiteralPath $node) -or !$mongo) { throw 'Instale os binários locais em .runtime (ver README).' }
$logs = Join-Path $runtime 'logs'
$dados = Join-Path $runtime 'mongo-data'
New-Item -ItemType Directory -Path $logs,$dados -Force | Out-Null
$env:TZ = 'America/Sao_Paulo'
$env:MONGO_URL = 'mongodb://127.0.0.1:27017/medagenda'
$env:PORT = '3000'
$env:IA_API_KEY = ''
$env:SEED_AO_INICIAR = 'true'
if (!(Get-NetTCPConnection -State Listen -LocalPort 27017 -ErrorAction SilentlyContinue)) {
  Start-Process -FilePath $mongo -ArgumentList @('--dbpath', ('"' + $dados + '"'), '--bind_ip', '127.0.0.1', '--port', '27017', '--logpath', ('"' + (Join-Path $logs 'mongo.log') + '"'), '--logappend') -WindowStyle Hidden | Out-Null
} else {
  $pidMongo = (Get-NetTCPConnection -State Listen -LocalPort 27017 | Select-Object -First 1).OwningProcess
  $processoMongo = Get-CimInstance Win32_Process -Filter "ProcessId=$pidMongo"
  if ($processoMongo.CommandLine -notlike ('*' + $dados + '*')) { throw 'A porta 27017 pertence a outra instância. Não vou usar nem restaurar esse banco.' }
}
for ($i=0; $i -lt 40; $i++) {
  if (Get-NetTCPConnection -State Listen -LocalPort 27017 -ErrorAction SilentlyContinue) { break }
  Start-Sleep -Milliseconds 250
}
if ($RestaurarDados) { & $node (Join-Path $repo 'api/src/seed.js'); if ($LASTEXITCODE) { throw 'Falha ao restaurar a massa.' } }
if (!(Get-NetTCPConnection -State Listen -LocalPort 3000 -ErrorAction SilentlyContinue)) {
  Start-Process -FilePath $node -ArgumentList @('src/server.js') -WorkingDirectory (Join-Path $repo 'api') -RedirectStandardOutput (Join-Path $logs 'api.out.log') -RedirectStandardError (Join-Path $logs 'api.err.log') -WindowStyle Hidden | Out-Null
}
if (!(Get-NetTCPConnection -State Listen -LocalPort 8080 -ErrorAction SilentlyContinue)) {
  Start-Process -FilePath $node -ArgumentList @('node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '8080', '--strictPort') -WorkingDirectory (Join-Path $repo 'web') -RedirectStandardOutput (Join-Path $logs 'web.out.log') -RedirectStandardError (Join-Path $logs 'web.err.log') -WindowStyle Hidden | Out-Null
}
for ($i=0; $i -lt 60; $i++) {
  try {
    $saude = Invoke-RestMethod 'http://localhost:3000/api/saude'
    Invoke-WebRequest 'http://localhost:8080' -UseBasicParsing | Out-Null
    Write-Output 'MedAgenda disponível: http://localhost:8080 (API: http://localhost:3000/api)'
    exit 0
  } catch { Start-Sleep -Seconds 1 }
}
throw 'Os serviços não responderam. Consulte .runtime/logs.'
