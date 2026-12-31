# Iz skeniranega PDF-ja izvleče strani kot JPG slike (deluje za skene, kjer je vsaka stran ena JPEG slika).
# Uporaba: powershell -File orodja/izvleci-strani.ps1 -pdf "C:\pot\zapiski.pdf" -out "C:\pot\strani"
param([Parameter(Mandatory)][string]$pdf, [Parameter(Mandatory)][string]$out)
New-Item -ItemType Directory -Force $out | Out-Null
$b = [IO.File]::ReadAllBytes($pdf)
$s = [Text.Encoding]::GetEncoding(28591).GetString($b)
$i = 0
foreach ($m in [regex]::Matches($s, '/DCTDecode')) {
  $st = $s.IndexOf('stream', $m.Index)
  if ($st -lt 0) { continue }
  $start = $st + 6
  if ($b[$start] -eq 13) { $start++ }
  if ($b[$start] -eq 10) { $start++ }
  $end = $s.IndexOf('endstream', $start)
  if ($end -lt 0) { continue }
  $i++
  $f = Join-Path $out ("p{0:D2}.jpg" -f $i)
  $fs = [IO.File]::Create($f); $fs.Write($b, $start, $end - $start); $fs.Close()
}
"Izvlečenih strani: $i"
