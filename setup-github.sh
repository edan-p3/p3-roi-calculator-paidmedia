#!/bin/bash

# P3 Media ROI Calculator - GitHub Setup Script
# This script will help you initialize Git and prepare for GitHub

echo "🚀 P3 Media ROI Calculator - GitHub Setup"
echo "=========================================="
echo ""

# Check if Git is installed
echo "Step 1: Checking Git installation..."
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install it first:"
    echo "   Run: xcode-select --install"
    exit 1
fi

echo "✅ Git is installed: $(git --version)"
echo ""

# Check if already a git repository
if [ -d ".git" ]; then
    echo "⚠️  This is already a Git repository."
    echo "   Current remote:"
    git remote -v
    echo ""
    read -p "Do you want to continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 0
    fi
else
    # Initialize Git
    echo "Step 2: Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
    echo ""
fi

# Check Git configuration
echo "Step 3: Checking Git configuration..."
GIT_NAME=$(git config --global user.name)
GIT_EMAIL=$(git config --global user.email)

if [ -z "$GIT_NAME" ]; then
    echo "⚠️  Git user name not set."
    read -p "Enter your name: " NAME
    git config --global user.name "$NAME"
    echo "✅ Git user name set to: $NAME"
fi

if [ -z "$GIT_EMAIL" ]; then
    echo "⚠️  Git user email not set."
    read -p "Enter your email: " EMAIL
    git config --global user.email "$EMAIL"
    echo "✅ Git user email set to: $EMAIL"
fi

echo ""
echo "Current Git configuration:"
echo "  Name:  $(git config --global user.name)"
echo "  Email: $(git config --global user.email)"
echo ""

# Add files
echo "Step 4: Adding files to Git..."
git add .
echo "✅ All files added to staging"
echo ""

# Show status
echo "Files to be committed:"
git status --short | head -20
if [ $(git status --short | wc -l) -gt 20 ]; then
    echo "... and $(( $(git status --short | wc -l) - 20 )) more files"
fi
echo ""

# Commit
read -p "Create initial commit? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    git commit -m "Initial commit: P3 Media ROI Calculator"
    echo "✅ Initial commit created"
    echo ""
fi

# Instructions for GitHub
echo "=========================================="
echo "✅ Local Git repository is ready!"
echo "=========================================="
echo ""
echo "📝 Next Steps:"
echo ""
echo "1. Create a GitHub repository:"
echo "   • Go to: https://github.com/new"
echo "   • Name: p3-roi-calculator"
echo "   • Visibility: Public or Private"
echo "   • Do NOT add README or .gitignore"
echo "   • Click 'Create repository'"
echo ""
echo "2. Connect to GitHub:"
echo "   Run these commands (replace YOUR-USERNAME):"
echo ""
echo "   git remote add origin https://github.com/YOUR-USERNAME/p3-roi-calculator.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Vercel:"
echo "   • Go to: https://vercel.com"
echo "   • Sign up with GitHub"
echo "   • Import your repository"
echo "   • Click Deploy!"
echo ""
echo "📖 Full guide: See DEPLOYMENT_GUIDE.md"
echo ""

