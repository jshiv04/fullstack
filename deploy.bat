@echo off
echo ========================================
echo    BFHL API Deployment Helper
echo ========================================
echo.

echo Choose your deployment option:
echo 1. Deploy to Vercel (Recommended)
echo 2. Deploy to Railway
echo 3. Deploy to Render
echo 4. Setup GitHub Repository
echo 5. Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto vercel
if "%choice%"=="2" goto railway
if "%choice%"=="3" goto render
if "%choice%"=="4" goto github
if "%choice%"=="5" goto exit

:vercel
echo.
echo ========================================
echo    Deploying to Vercel
echo ========================================
echo.
echo 1. Make sure you have a Vercel account
echo 2. Your code should be on GitHub
echo 3. Go to vercel.com and import your repo
echo.
echo Press any key to continue...
pause >nul
goto menu

:railway
echo.
echo ========================================
echo    Deploying to Railway
echo ========================================
echo.
echo 1. Make sure you have a Railway account
echo 2. Your code should be on GitHub
echo 3. Go to railway.app and deploy from GitHub
echo.
echo Press any key to continue...
pause >nul
goto menu

:render
echo.
echo ========================================
echo    Deploying to Render
echo ========================================
echo.
echo 1. Make sure you have a Render account
echo 2. Your code should be on GitHub
echo 3. Go to render.com and create Web Service
echo.
echo Press any key to continue...
pause >nul
goto menu

:github
echo.
echo ========================================
echo    Setting up GitHub Repository
echo ========================================
echo.
echo Run these commands in your terminal:
echo.
echo git init
echo git add .
echo git commit -m "Initial commit: BFHL API for VIT"
echo git branch -M main
echo git remote add origin https://github.com/YOUR_USERNAME/bfhl-api.git
echo git push -u origin main
echo.
echo Press any key to continue...
pause >nul
goto menu

:menu
cls
goto start

:exit
echo.
echo Goodbye! Good luck with your deployment!
echo.
pause
exit

:start
echo ========================================
echo    BFHL API Deployment Helper
echo ========================================
echo.

echo Choose your deployment option:
echo 1. Deploy to Vercel (Recommended)
echo 2. Deploy to Railway
echo 3. Deploy to Render
echo 4. Setup GitHub Repository
echo 5. Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto vercel
if "%choice%"=="2" goto railway
if "%choice%"=="3" goto render
if "%choice%"=="4" goto github
if "%choice%"=="5" goto exit
