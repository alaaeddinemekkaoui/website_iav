# 📤 GitHub Publishing Guide - Complete Instructions

## 🎯 What You Need to Know

Your website is now ready to be published on GitHub Pages. This guide walks you through every step.

---

## ✅ Step-by-Step Instructions

### Step 1: Verify Your Setup

```bash
# Navigate to your project
cd c:\Users\Link\Desktop\iav-hassan-ii-react

# Check everything is in place
dir

# You should see:
# - package.json (with homepage and deploy scripts)
# - src/ (your React code)
# - public/ (index.html)
# - .github/workflows/ (GitHub Actions)
```

### Step 2: Install Dependencies

```bash
npm install
```

**What it does:**
- Downloads all required packages (React, React Router, Framer Motion, etc.)
- Creates `node_modules/` folder
- Installs `gh-pages` for deployment

### Step 3: Test Your Build

```bash
npm run build
```

**What it does:**
- Compiles your React code to optimized JavaScript
- Creates a `build/` folder with production-ready files
- Takes about 1-2 minutes

**Expected output:**
```
> react-scripts build
The build folder is ready to be deployed.
```

### Step 4: Deploy to GitHub Pages

```bash
npm run deploy
```

**What it does:**
- Runs `npm run build` (if not done)
- Uploads `build/` folder to `gh-pages` branch
- GitHub automatically publishes the site

**Expected output:**
```
Published
```

### Step 5: Verify Deployment

1. **Wait 1-2 minutes** for GitHub to process
2. **Visit your live site:**
   ```
   https://alaaeddinemekkaoui.github.io/website_iav/
   ```

3. **Check GitHub Pages Settings:**
   - Go to: https://github.com/alaaeddinemekkaoui/website_iav
   - Click Settings → Pages
   - Verify:
     - Source: `gh-pages` branch
     - Domain: Shows your URL

---

## 🔄 Full Command Sequence (Copy & Paste)

If you want to run everything at once:

```bash
cd c:\Users\Link\Desktop\iav-hassan-ii-react && npm install && npm run build && npm run deploy
```

Then visit: **https://alaaeddinemekkaoui.github.io/website_iav/**

---

## 📝 Configuration Already Done

✅ **package.json** updated with:
- `"homepage": "https://alaaeddinemekkaoui.github.io/website_iav/"`
- `"deploy": "gh-pages -d build"`
- `"predeploy": "npm run build"`

✅ **.gitignore** configured to exclude:
- `node_modules/`
- `build/`
- `.DS_Store`
- `.env` files

✅ **GitHub Actions** workflow created:
- Automatically deploys on push to `main`
- Located in `.github/workflows/deploy.yml`

✅ **Documentation** provided:
- `QUICK_DEPLOY.md` - Quick reference
- `GITHUB_DEPLOYMENT.md` - Detailed guide
- `DEPLOYMENT_CHECKLIST.md` - Verification checklist

---

## 🎯 First-Time Repository Setup

If you haven't pushed to GitHub yet, run these first:

```bash
# Navigate to project
cd c:\Users\Link\Desktop\iav-hassan-ii-react

# Initialize git (if not done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: IAV Hassan II website"

# Connect to GitHub repository
git remote add origin https://github.com/alaaeddinemekkaoui/website_iav.git

# Set main as default branch
git branch -M main

# Push to GitHub
git push -u origin main

# Now deploy
npm run deploy
```

---

## 📊 What Gets Deployed

| File/Folder | Action | Result |
|------------|--------|--------|
| `build/` | Uploaded to `gh-pages` branch | **Live website** |
| `node_modules/` | Excluded (in .gitignore) | Not uploaded |
| `.env` | Excluded (in .gitignore) | Not exposed |
| `src/` | Compiled to JavaScript | Part of `build/` |
| `public/` | Copied to `build/` | Served as static files |

---

## ✨ Your Deployed Site Includes

✅ All 8 sections (Hero, Domains, Events, News, Story, Rankings, Partnerships, Footer)
✅ Bilingual support (French & English)
✅ Responsive design (Mobile, Tablet, Desktop)
✅ Smooth animations & transitions
✅ Fast performance optimization
✅ SEO-friendly structure

---

## 🔗 Important URLs

| Resource | URL |
|----------|-----|
| **Live Website** | https://alaaeddinemekkaoui.github.io/website_iav/ |
| **GitHub Repository** | https://github.com/alaaeddinemekkaoui/website_iav |
| **Repository Settings** | https://github.com/alaaeddinemekkaoui/website_iav/settings/pages |
| **Deployment Logs** | https://github.com/alaaeddinemekkaoui/website_iav/deployments |

---

## 🆘 Troubleshooting

### ❌ Problem: "404 Not Found" on website

**Solution:**
```bash
# 1. Wait 2-3 minutes for GitHub to process
# 2. Clear browser cache (Ctrl+Shift+Delete)
# 3. Check Settings → Pages shows "gh-pages" branch
# 4. Redeploy if needed
npm run deploy
```

### ❌ Problem: Styles or images not loading

**Solution:**
```bash
# 1. Rebuild the project
npm run build

# 2. Redeploy
npm run deploy

# 3. Clear browser cache and hard refresh (Ctrl+F5)
```

### ❌ Problem: "npm run deploy" fails

**Solution:**
```bash
# 1. Check internet connection
# 2. Verify git configuration
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"

# 3. Reinstall dependencies
rm -r node_modules
npm install

# 4. Try deploy again
npm run deploy
```

### ❌ Problem: Different content than local version

**Solution:**
```bash
# 1. Commit changes to git first
git add .
git commit -m "Your message"
git push origin main

# 2. Then deploy
npm run deploy

# 3. Wait 1-2 minutes for update
```

---

## 🔄 Updating Your Website

After the initial deployment, to push updates:

```bash
# 1. Make code changes in your editor

# 2. Commit changes
git add .
git commit -m "Update: description of what changed"

# 3. Push to GitHub
git push origin main

# 4. Deploy update
npm run deploy

# 5. Visit site to verify (1-2 minutes wait)
```

**Option: Automatic Updates**

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically:
- Detect pushes to `main` branch
- Build your project
- Deploy to GitHub Pages

No need to run `npm run deploy` manually after the first time!

---

## 📋 Deployment Checklist

Before and after deployment, verify:

### Before:
- [ ] All code changes committed
- [ ] `npm run build` completes without errors
- [ ] Build folder created and optimized

### After:
- [ ] Site loads at GitHub Pages URL
- [ ] All pages accessible
- [ ] Language toggle works (FR/EN)
- [ ] Responsive on mobile
- [ ] No console errors (F12 → Console tab)
- [ ] Images loading correctly
- [ ] Links working

---

## 📚 Documentation Files

In your project folder:

| File | Purpose |
|------|---------|
| `QUICK_DEPLOY.md` | Fast deployment reference |
| `GITHUB_DEPLOYMENT.md` | Detailed deployment guide |
| `DEPLOYMENT_CHECKLIST.md` | Pre/post deployment checklist |
| `GITHUB_README.md` | GitHub repository README |
| `.github/workflows/deploy.yml` | Automatic deployment workflow |

---

## 🚀 Next Steps

### Immediate (Today)
1. Run `npm install`
2. Run `npm run build` to test
3. Run `npm run deploy` to go live
4. Visit https://alaaeddinemekkaoui.github.io/website_iav/

### Short Term (This Week)
- [ ] Share link with team
- [ ] Test on different browsers/devices
- [ ] Verify all content displays correctly
- [ ] Check mobile responsiveness
- [ ] Test language toggle

### Long Term (Ongoing)
- [ ] Monitor deployment logs
- [ ] Update content as needed
- [ ] Keep dependencies updated (`npm outdated`)
- [ ] Review website analytics

---

## 🎉 You're All Set!

Your website is ready to go live. The deployment process is:

```bash
npm run deploy
```

That's it! Your changes will be live in 1-2 minutes.

---

**Questions?** Check:
- `QUICK_DEPLOY.md` - For quick reference
- `GITHUB_DEPLOYMENT.md` - For detailed help
- `DEPLOYMENT_CHECKLIST.md` - For verification

**Ready?** Run:
```bash
npm run deploy
```

---

*Last Updated: December 2025*
