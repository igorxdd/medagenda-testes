param([Parameter(Mandatory=$true)][string]$Docker,[Parameter(Mandatory=$true)][string]$Saida,[int]$DuracaoSegundos=930)
$ErrorActionPreference='Stop'
$repo=Split-Path $PSScriptRoot -Parent
Set-Location -LiteralPath $repo
$ids=@(& $Docker compose ps -q)
if(!$ids.Count){throw 'Nenhum container do projeto disponível.'}
$inicio=Get-Date
while(((Get-Date)-$inicio).TotalSeconds -lt $DuracaoSegundos){
    $instante=(Get-Date).ToUniversalTime().ToString('o')
    $linhas=& $Docker stats --no-stream --format '{{json .}}' @ids
    if($LASTEXITCODE -ne 0){throw 'Falha ao consultar docker stats.'}
    foreach($linha in $linhas){
        $amostra=[pscustomobject]@{instanteUTC=$instante;origem='docker stats --no-stream --format {{json .}}';dados=($linha|ConvertFrom-Json)}
        $amostra|ConvertTo-Json -Compress -Depth 5|Add-Content -LiteralPath $Saida -Encoding UTF8
    }
    Start-Sleep -Seconds 3
}
