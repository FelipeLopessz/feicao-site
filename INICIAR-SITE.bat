@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "NPM_CONFIG_REGISTRY=https://registry.npmjs.org/"
set "NPM_CONFIG_AUDIT=false"
set "NPM_CONFIG_FUND=false"

echo ==========================================
echo       FEICAO CALCADOS - SITE LOCAL
echo ==========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo O Node.js nao foi encontrado neste computador.
  echo Instale o Node.js 20 ou superior e execute este arquivo novamente.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
  echo Instalando as dependencias pelo registro publico do npm...
  call npm ci --registry=https://registry.npmjs.org/ --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo A instalacao nao foi concluida.
    echo Feche outros terminais ou programas que estejam usando esta pasta,
    echo execute CORRIGIR-INSTALACAO.bat e tente novamente.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando o site...
echo O endereco aparecera abaixo, normalmente http://localhost:5173
echo Para encerrar, pressione CTRL+C.
echo.
call npm run dev
pause
