@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "NPM_CONFIG_REGISTRY=https://registry.npmjs.org/"
set "NPM_CONFIG_AUDIT=false"
set "NPM_CONFIG_FUND=false"

echo ==========================================
echo   FEICAO - CORRIGIR DEPENDENCIAS DO SITE
echo ==========================================
echo.
echo Feche antes qualquer servidor Vite aberto nesta pasta.
echo.

if exist "node_modules" (
  echo Removendo a instalacao incompleta...
  rmdir /s /q "node_modules"
)

if exist "node_modules" (
  echo.
  echo Nao foi possivel remover a pasta node_modules.
  echo Feche o VS Code, terminais e processos Node que estejam usando o projeto.
  echo Depois execute este arquivo novamente.
  echo.
  pause
  exit /b 1
)

echo Limpando apenas os metadados problemáticos do cache...
call npm cache verify

echo.
echo Instalando pelo registro publico do npm...
call npm ci --registry=https://registry.npmjs.org/ --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo A instalacao ainda encontrou um erro.
  echo Confira se o Node.js 20 ou superior esta instalado.
  echo.
  pause
  exit /b 1
)

echo.
echo Instalacao corrigida com sucesso.
echo Agora execute INICIAR-SITE.bat ou rode npm run dev.
echo.
pause
