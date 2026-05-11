@echo off
echo ========================================
echo   NexaFlow AI - Pushing to GitHub
echo ========================================
echo.

cd /d "c:\Users\Victus\OneDrive\Desktop\ai agent"

echo [1/6] Initializing Git...
git init

echo.
echo [2/6] Adding all files...
git add index.html style.css agents.js pipeline.js app.js README.md

echo.
echo [3/6] Committing...
git commit -m "NexaFlow AI - Multi-Agent Company Intelligence System"

echo.
echo [4/6] Setting main branch...
git branch -M main

echo.
echo [5/6] Adding remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/krishnachidar111-max/NexaFlow-AI.git

echo.
echo [6/6] Pushing to GitHub...
git push -u origin main --force

echo.
echo ========================================
echo   Done! Check your GitHub repo.
echo ========================================
pause
