$ErrorActionPreference='Stop'
$repo=Split-Path $PSScriptRoot -Parent
$dockerBin=Join-Path $env:LOCALAPPDATA 'Programs\DockerDesktop\resources\bin'
$docker=Join-Path $dockerBin 'docker.exe'
$env:Path=$dockerBin+';'+$env:Path
$env:JAVA_HOME='C:\Users\igord\Tools\jdk-21'
$env:TZ='America/Sao_Paulo'
$jmeter=Join-Path $repo '.runtime\apache-jmeter-5.6.3\bin\jmeter.bat'
$manifest=[ordered]@{ambiente='Docker Desktop/WSL 2, API e MongoDB em containers; JMeter no Windows da mesma máquina';estado='Em execução';versaoDocker=(& $docker version --format '{{.Server.Version}}');versaoDesktop=(& $docker version --format '{{.Server.Platform.Name}}');versaoCompose=(& $docker compose version --short);recursosDocker=((& $docker info --format '{"cpus":{{.NCPU}},"memoriaBytes":{{.MemTotal}}}')|ConvertFrom-Json);inicioUTC=(Get-Date).ToUniversalTime().ToString('o')}
$manifestFile=Join-Path $repo 'jmeter\execucoes-docker.json'
function Salvar { $manifest|ConvertTo-Json -Depth 8|Set-Content -LiteralPath $manifestFile -Encoding UTF8 }
function InicioJMeter($file){
 $linha=Get-Content -LiteralPath $file|Where-Object{$_ -like '*Starting ThreadGroup: 1 :*'}|Select-Object -First 1
 if($linha){return ([datetimeoffset]::ParseExact(($linha.Substring(0,23)+' -03:00'),'yyyy-MM-dd HH:mm:ss,fff zzz',[System.Globalization.CultureInfo]::InvariantCulture)).ToUniversalTime().ToString('o')}
 return $null
}
try{
 foreach($fase in @('carga','stress')){
  Set-Location -LiteralPath $repo
  & $docker compose exec -T api npm run seed
  if($LASTEXITCODE -ne 0){throw 'Falha no seed Docker.'}
  $stamp='docker-'+(Get-Date -Format 'yyyyMMdd-HHmmss')
  $log=Join-Path $repo ('.runtime\jmeter-'+$fase+'-'+$stamp+'.log')
  $jtl='resultados/'+$fase+'-'+$stamp+'.jtl'
  $html='relatorios/'+$fase+'-'+$stamp
  $manifest[$fase]=[ordered]@{stamp=$stamp;inicioPreparacaoUTC=(Get-Date).ToUniversalTime().ToString('o');estado='Em execução';restauracao='Seed executado imediatamente antes da rodada';usuarios=$(if($fase -eq 'carga'){50}else{@(50,100,200,400,600,800)});duracaoSegundos=$(if($fase -eq 'carga'){300}else{900});arquivo=$jtl;relatorio=$html;log=$log}
  if($fase -eq 'stress'){
   $coleta=Join-Path $repo ('jmeter\resultados\docker-stats-'+$stamp+'.jsonl')
   $manifest[$fase]['dockerStats']=$coleta
   $mon=Join-Path $PSScriptRoot 'monitorar-docker.ps1'
   $monitor=Start-Process -FilePath powershell.exe -WindowStyle Hidden -PassThru -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',('"'+$mon+'"'),'-Docker',('"'+$docker+'"'),'-Saida',('"'+$coleta+'"'),'-DuracaoSegundos','930')
  }
  Salvar
  Set-Location -LiteralPath (Join-Path $repo 'jmeter')
  Write-Output ('INÍCIO '+$fase+' '+$stamp)
  & $jmeter -n -t ($fase+'.jmx') -l $jtl -e -o $html -j $log '-Jjmeter.reportgenerator.overall_granularity=10000'
  if($LASTEXITCODE -ne 0){throw ('JMeter terminou com erro na fase '+$fase)}
  $manifest[$fase]['inicioUTC']=InicioJMeter $log
  $manifest[$fase]['fimUTC']=(Get-Date).ToUniversalTime().ToString('o')
  $manifest[$fase]['estado']='Concluído'
  Salvar
  Write-Output ('FIM '+$fase+' '+$stamp)
 }
 $manifest['estado']='Concluído';$manifest['fimUTC']=(Get-Date).ToUniversalTime().ToString('o');Salvar
}catch{$manifest['estado']='Falhou';$manifest['erro']=$_.Exception.Message;Salvar;throw}
