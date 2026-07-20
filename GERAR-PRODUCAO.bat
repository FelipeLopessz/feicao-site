@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "NPM_CONFIG_REGISTRY=https://registry.npmjs.org/"
set "NPM_CONFIG_AUDIT=false"
set "NPM_CONFIG_FUND=false"

echo ==========================================
echo   FEICAO CALCADOS - GERAR PRODUCAO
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
    echo Execute CORRIGIR-INSTALACAO.bat e tente novamente.
    echo.
    pause
    exit /b 1
  )
)

echo Gerando os arquivos finais...
call npm run build
if errorlevel 1 (
  echo.
  echo A geracao encontrou um erro.
  pause
  exit /b 1
)

echo.
echo Pronto. Os arquivos finais estao na pasta dist.
pause
