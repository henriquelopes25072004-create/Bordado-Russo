# =====================================================================
#  OTIMIZADOR DE IMAGENS — Vivendo de Bordado Russo
#  Coloque fotos (.jpg/.jpeg/.png) em assets\img\raw\ e execute:
#     powershell -ExecutionPolicy Bypass -File tools\otimizar-imagens.ps1
#  Gera em assets\img\:  <nome>.jpg (até 1440 px) e <nome>-sm.jpg (720 px)
#  Use no config.js:  FOTO("<nome>", "texto alternativo", false)
# =====================================================================
param(
  [int]$Grande = 1440,
  [int]$Pequena = 720,
  [int]$Qualidade = 80
)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$base = Split-Path -Parent $PSScriptRoot
$raw = Join-Path $base "assets\img\raw"
$out = Join-Path $base "assets\img"
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }

function Salvar($origem, $destino, $largura, $q) {
  $im = [System.Drawing.Image]::FromFile($origem)
  $w = [math]::Min($largura, $im.Width)
  $h = [int][math]::Round($im.Height * $w / $im.Width)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.DrawImage($im, 0, 0, $w, $h)
  $p = New-Object System.Drawing.Imaging.EncoderParameters 1
  $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$q)
  $bmp.Save($destino, $codec, $p)
  $g.Dispose(); $bmp.Dispose(); $im.Dispose()
  "{0,-34} {1,5}x{2,-5} {3,5} KB" -f (Split-Path $destino -Leaf), $w, $h, [int]((Get-Item $destino).Length / 1KB)
}

Get-ChildItem $raw -File | Where-Object { $_.Extension -match '^\.(jpe?g|png)$' } | ForEach-Object {
  Salvar $_.FullName (Join-Path $out ($_.BaseName + ".jpg")) $Grande $Qualidade
  Salvar $_.FullName (Join-Path $out ($_.BaseName + "-sm.jpg")) $Pequena ($Qualidade - 4)
}
