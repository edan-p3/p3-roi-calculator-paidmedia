# 🚀 Complete Guide: Deploy to GitHub & Vercel

## Step-by-Step Guide for Beginners

This guide will walk you through:
1. Setting up Git locally
2. Creating a GitHub repository
3. Pushing your code to GitHub
4. Deploying to Vercel

---

## 📋 Prerequisites

Before we start, make sure you have:
- [ ] A GitHub account (create one at https://github.com/signup)
- [ ] Git installed on your Mac (we'll check this)
- [ ] A Vercel account (we'll create this later)

---

## Part 1: Initialize Git & Push to GitHub

### Step 1: Check if Git is Installed

Open Terminal and run:

```bash
git --version
```

**Expected output:** `git version 2.x.x`

**If not installed:** Git should be pre-installed on Mac. If not, run:
```bash
xcode-select --install
```

---

### Step 2: Configure Git (One-Time Setup)

**Only do this if you haven't used Git before:**

```bash
# Set your name (use your real name)
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Check configuration
git config --global --list
```

---

### Step 3: Initialize Git Repository

**Run these commands one by one in Terminal:**

```bash
# Navigate to your project folder
cd /Users/edandvora/Documents/p3-roi-calc

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: P3 Media ROI Calculator"
```

**What just happened?**
- `git init` - Created a new Git repository
- `git add .` - Added all files to be tracked
- `git commit` - Saved a snapshot of your code

---

### Step 4: Create GitHub Repository

**Go to GitHub:**

1. Open your browser and go to https://github.com
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**

**Fill in the details:**
- **Repository name:** `p3-roi-calculator` (or any name you prefer)
- **Description:** "P3 Media ROI Calculator - Professional ROI projection tool"
- **Visibility:** Choose **Public** or **Private**
- **Important:** Do NOT check "Add README" or "Add .gitignore" (we already have these)

4. Click **"Create repository"**

---

### Step 5: Connect Local Repository to GitHub

**GitHub will show you a page with commands. Use these:**

Copy the commands under **"…or push an existing repository from the command line"**

They will look like this:

```bash
git remote add origin https://github.com/YOUR-USERNAME/p3-roi-calculator.git
git branch -M main
git push -u origin main
```

**Run these commands in Terminal:**

```bash
# Add GitHub as remote repository
git remote add origin https://github.com/YOUR-USERNAME/p3-roi-calculator.git

# Rename branch to main
git branch -M main

# Push code to GitHub
git push -u origin main
```

**If prompted for credentials:**
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your password)

---

### Step 6: Create GitHub Personal Access Token (If Needed)

**If you need to authenticate:**

1. Go to https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: "P3 ROI Calculator Deployment"
4. Select expiration: **90 days** (or your preference)
5. Check these scopes:
   - [x] **repo** (all checkboxes under repo)
6. Click **"Generate token"**
7. **IMPORTANT:** Copy the token immediately (you won't see it again!)
8. Use this token as your password when pushing to GitHub

---

### Step 7: Verify on GitHub

1. Go to `https://github.com/YOUR-USERNAME/p3-roi-calculator`
2. You should see all your files!

✅ **Success!** Your code is now on GitHub!

---

## Part 2: Deploy to Vercel

### Step 1: Create Vercel Account

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (easiest option)
4. Authorize Vercel to access your GitHub account

---

### Step 2: Import Project from GitHub

**On Vercel Dashboard:**

1. Click **"Add New..."** → **"Project"**
2. Find your repository: `p3-roi-calculator`
3. Click **"Import"**

---

### Step 3: Configure Project Settings

**Vercel will auto-detect your framework (Vite).**

**Build Settings (Vercel should auto-fill these):**
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

**Root Directory:**
- Leave as `.` (root)

---

### Step 4: Deploy!

1. Click **"Deploy"**
2. Wait 1-2 minutes while Vercel builds your site
3. You'll see a success screen with your live URL!

**Your site will be live at:**
```
https://p3-roi-calculator.vercel.app
```
(or a similar auto-generated domain)

---

### Step 5: Test Your Live Site

1. Click the **"Visit"** button or copy the URL
2. Test the ROI Calculator
3. Try downloading a PDF report
4. Check that the logo appears

✅ **Congratulations!** Your site is live!

---

## Part 3: Custom Domain (Optional)

### If You Want a Custom Domain:

1. Go to your project on Vercel
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `roi.pthreemedia.com`)
4. Follow Vercel's instructions to update your DNS settings

---

## Part 4: Making Updates

### After Making Changes to Your Code:

**Run these commands in Terminal:**

```bash
# Stage all changes
git add .

# Commit with a message describing your changes
git commit -m "Description of what you changed"

# Push to GitHub
git push
```

**What happens next:**
- ✅ Code is pushed to GitHub
- ✅ Vercel automatically detects the change
- ✅ Vercel rebuilds and redeploys your site (takes 1-2 minutes)
- ✅ Your live site is updated!

**That's it! Vercel auto-deploys whenever you push to GitHub.**

---

## 📝 Quick Command Reference

### Git Commands You'll Use:

```bash
# Check status of your files
git status

# Add all changed files
git add .

# Add specific file
git add path/to/file.js

# Commit changes
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest changes (if working with others)
git pull

# See commit history
git log --oneline
```

---

## 🚨 Troubleshooting

### Issue: "Permission denied" when pushing

**Solution:** You need a Personal Access Token (see Step 6 above)

### Issue: "Repository not found"

**Solution:** Check your remote URL:
```bash
git remote -v
```
Make sure it matches your GitHub repository URL.

### Issue: Vercel build fails

**Common causes:**
1. Missing dependencies in `package.json`
2. Build command is incorrect
3. Environment variables missing

**Check the build logs on Vercel for details.**

### Issue: Logo not showing on live site

**Solution:** Make sure logo files are in `/public/` folder and committed to Git:
```bash
git add public/p3-logo-*.png
git commit -m "Add logo files"
git push
```

---

## 🎯 Success Checklist

After deployment, verify:

- [ ] Site loads at your Vercel URL
- [ ] Calculator form works
- [ ] PDF download works
- [ ] P3 Media logo appears
- [ ] All calculations are correct
- [ ] Contact info is correct (contact@pthreemedia.com)

---

## 📱 Next Steps

### Recommended:

1. **Set up custom domain** (if you have one)
2. **Enable analytics** in Vercel dashboard
3. **Set up environment variables** (if needed for backend)
4. **Test on mobile devices**
5. **Share the link!**

---

## 🔗 Important URLs to Bookmark

- **Your GitHub Repo:** `https://github.com/YOUR-USERNAME/p3-roi-calculator`
- **Your Live Site:** `https://p3-roi-calculator.vercel.app`
- **Vercel Dashboard:** `https://vercel.com/dashboard`
- **GitHub Tokens:** `https://github.com/settings/tokens`

---

## 💡 Pro Tips

### Auto-Deploy on Every Push
Vercel automatically deploys when you push to GitHub's `main` branch. This is called **Continuous Deployment**.

### Preview Deployments
Every pull request gets its own preview URL. Great for testing changes!

### Environment Variables
If you need environment variables (like API keys), add them in:
**Vercel Dashboard → Your Project → Settings → Environment Variables**

### Rollback a Deployment
If something breaks, you can rollback to a previous deployment in:
**Vercel Dashboard → Your Project → Deployments → Click on old deployment → Promote to Production**

---

## 🎓 Learning More

### Git Basics:
- https://try.github.io
- https://learngitbranching.js.org

### Vercel Docs:
- https://vercel.com/docs

### GitHub Docs:
- https://docs.github.com

---

## ✅ Summary

**What we did:**
1. ✅ Initialized Git repository locally
2. ✅ Created GitHub repository
3. ✅ Pushed code to GitHub
4. ✅ Connected Vercel to GitHub
5. ✅ Deployed site to Vercel
6. ✅ Site is now live!

**Your workflow going forward:**
```
Make changes → git add . → git commit -m "message" → git push
↓
Vercel auto-deploys your changes (1-2 minutes)
↓
Your live site is updated!
```

---

**You're now a GitHub + Vercel pro! 🎉**

Need help? Check the troubleshooting section above or let me know!

