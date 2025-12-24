# 🚀 Quick Start: Deploy in 5 Minutes!

## Option 1: Use the Setup Script (Easiest!)

### Step 1: Run the Setup Script

Open Terminal and run:

```bash
cd /Users/edandvora/Documents/p3-roi-calc
./setup-github.sh
```

Follow the prompts! The script will:
- ✅ Check Git installation
- ✅ Configure Git (if needed)
- ✅ Initialize repository
- ✅ Create first commit
- ✅ Show you next steps

---

## Option 2: Manual Setup (Step-by-Step)

### Step 1: Open Terminal

**Mac:** Press `Cmd + Space`, type "Terminal", press Enter

### Step 2: Navigate to Your Project

```bash
cd /Users/edandvora/Documents/p3-roi-calc
```

### Step 3: Initialize Git

```bash
git init
git add .
git commit -m "Initial commit: P3 Media ROI Calculator"
```

**Expected output:**
```
Initialized empty Git repository...
[main (root-commit) abc1234] Initial commit: P3 Media ROI Calculator
 XX files changed, XXX insertions(+)
```

---

## Step 4: Create GitHub Repository

### A. Go to GitHub

1. Open browser: https://github.com/new
2. Sign in (or create account)

### B. Fill Repository Details

- **Repository name:** `p3-roi-calculator`
- **Description:** "P3 Media ROI Calculator"
- **Public** or **Private** (your choice)
- **DO NOT** check:
  - [ ] Add a README file
  - [ ] Add .gitignore
  - [ ] Choose a license

3. Click **"Create repository"**

---

## Step 5: Push to GitHub

GitHub will show you commands. **Copy and paste these into Terminal:**

```bash
git remote add origin https://github.com/YOUR-USERNAME/p3-roi-calculator.git
git branch -M main
git push -u origin main
```

**Replace `YOUR-USERNAME` with your actual GitHub username!**

### If Prompted for Login:

**Username:** Your GitHub username
**Password:** Use a Personal Access Token

**To create token:**
1. Go to: https://github.com/settings/tokens
2. Click: "Generate new token (classic)"
3. Select: ✅ repo (all checkboxes)
4. Click: "Generate token"
5. Copy the token (you won't see it again!)
6. Paste it when prompted for password

---

## Step 6: Deploy to Vercel

### A. Go to Vercel

1. Open: https://vercel.com/signup
2. Click **"Continue with GitHub"**
3. Authorize Vercel

### B. Import Project

1. Click **"Add New..."** → **"Project"**
2. Find: `p3-roi-calculator`
3. Click **"Import"**

### C. Configure (Auto-detected)

Vercel will automatically detect:
- **Framework:** Vite ✅
- **Build Command:** `npm run build` ✅
- **Output Directory:** `dist` ✅

4. Click **"Deploy"**

### D. Wait for Deployment

- ⏳ Building... (1-2 minutes)
- ✅ Success!

---

## Step 7: Your Site is Live! 🎉

Vercel will show you:
```
https://p3-roi-calculator.vercel.app
```

**Click "Visit" to see your live site!**

---

## 📝 Making Updates Later

When you make changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

**Vercel automatically redeploys!** (1-2 minutes)

---

## ✅ Success Checklist

After deployment, test:

- [ ] Site loads at Vercel URL
- [ ] Calculator works
- [ ] Can fill out form
- [ ] Can download PDF
- [ ] Logo appears
- [ ] Contact info is correct

---

## 🚨 Common Issues

### "Permission denied" when pushing

**Fix:** You need a Personal Access Token (see Step 5 above)

### "Repository not found"

**Fix:** Double-check the repository URL:
```bash
git remote -v
```

### Vercel build fails

**Fix:** Check the build logs on Vercel. Usually:
- Missing dependencies
- Build command issue

---

## 🎯 Your Workflow Now

```
1. Make changes to code
   ↓
2. git add .
   ↓
3. git commit -m "what you changed"
   ↓
4. git push
   ↓
5. Vercel auto-deploys (1-2 min)
   ↓
6. Your site is updated! ✅
```

---

## 📱 Share Your Site

Once deployed, share your Vercel URL:
```
https://p3-roi-calculator.vercel.app
```

Or set up custom domain:
```
https://roi.pthreemedia.com
```

---

## 🆘 Need Help?

1. Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions
2. Vercel docs: https://vercel.com/docs
3. GitHub docs: https://docs.github.com

---

## 🎉 You're Done!

Your P3 Media ROI Calculator is now:
- ✅ Version controlled with Git
- ✅ Backed up on GitHub  
- ✅ Live on the internet via Vercel
- ✅ Auto-deploys on every push

**Congratulations! 🎊**

---

**Time to deploy:** ~5 minutes
**Cost:** $0 (Free tier)
**Updates:** Automatic
**Uptime:** 99.99%

🚀 **Now go share your calculator with the world!**

