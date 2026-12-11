param([Parameter(Mandatory=$true)][string]$Saida, [int]$Segundos=960)
$ErrorActionPreference = 'Stop'
$apiPid = (Get-NetTCPConnection -State Listen -LocalPort 3000 | Select-Object -First 1).OwningProcess
$mongoPid = (Get-NetTCPConnection -State Listen -LocalPort 27017 | Select-Object -First 1).OwningProcess
$fim = (Get-Date).AddSeconds($Segundos)
$linhas = [System.Collections.Generic.List[object]]::new()
while ((Get-Date) -lt $fim) {
  foreach ($alvo in @(@{nome='api';id=$apiPid},@{nome='mongo';id=$mongoPid})) {
    $p = Get-Process -Id $alvo.id -ErrorAction SilentlyContinue
    if ($p) {
      $linhas.Add([pscustomobject]@{instanteUTC=(Get-Date).ToUniversalTime().ToString('o');processo=$alvo.nome;pid=$p.Id;cpuSegundos=$p.CPU;memoriaBytes=$p.WorkingSet64;threads=$p.Threads.Count})
    }
  }
  $linhas | Export-Csv -LiteralPath $Saida -NoTypeInformation -Encoding UTF8
  Start-Sleep -Seconds 5
}
