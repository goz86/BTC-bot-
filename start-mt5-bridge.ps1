$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$bridge = Join-Path $root "mt5_bridge"
$venv = Join-Path $bridge ".venv"
$python = Join-Path $venv "Scripts\python.exe"

if (-not (Test-Path $python)) {
  Write-Host "Tạo virtual environment cho MT5 bridge..."
  python -m venv $venv
  & $python -m pip install --upgrade pip
  & $python -m pip install -r (Join-Path $bridge "requirements.txt")
}

Write-Host "Khởi động MT5 bridge tại http://127.0.0.1:8765"
& $python (Join-Path $bridge "server.py")
