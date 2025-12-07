# ⚡ Deploy NOW - Copy & Paste Commands

## 🎯 Do This NOW to Go Live

Open PowerShell and run these commands one by one:

---

## Step 1: Navigate to Your Project
```powershell
cd c:\Users\Link\Desktop\iav-hassan-ii-react
```

---

## Step 2: Install Dependencies
```powershell
npm install
```

**Wait for this to complete** (2-5 minutes)

---

## Step 3: Build for Production
```powershell
npm run build
```

**Wait for this to complete** (1-2 minutes)

Expected output:
```
> react-scripts build
The build folder is ready to be deployed.
```

---

## Step 4: Deploy to GitHub Pages
```powershell
npm run deploy
```

**Wait for this to complete** (30-60 seconds)

Expected output:
```
Published
```

---

## Step 5: Visit Your Live Website

Open your browser and go to:
```
https://alaaeddinemekkaoui.github.io/website_iav/
```

**Wait 1-2 minutes** for GitHub to process the deployment.

---

## ✅ Verification

When the website loads, verify:
- [ ] Homepage visible
- [ ] All 8 sections load (Hero, Domains, Events, etc.)
- [ ] Language toggle works (FR/EN)
- [ ] Responsive on mobile (open DevTools: F12)
- [ ] No console errors (F12 → Console tab)

---

## 🎉 Done!

Your website is now **LIVE** at:

### 🌐 https://alaaeddinemekkaoui.github.io/website_iav/

---

## 🔄 For Future Updates

After making changes:

```powershell
# Commit changes
git add .
git commit -m "Update: your description"
git push origin main

# Deploy
npm run deploy
```

Or just push and let GitHub Actions auto-deploy!

---

## 📊 All-in-One Command (If npm/git are ready)

```powershell
npm install ; npm run build ; npm run deploy
```

Then visit: https://alaaeddinemekkaoui.github.io/website_iav/

---

## ⚠️ If Something Goes Wrong

### 404 Error?
```powershell
# Wait 2-3 minutes, then:
# - Clear cache: Ctrl+Shift+Delete
# - Hard refresh: Ctrl+F5
# - Check GitHub Settings → Pages
```

### Build fails?
```powershell
# Clean and retry
rm -r node_modules
npm install
npm run build
```

### Deployment fails?
```powershell
# Check git config
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"

# Try again
npm run deploy
```

---

## 📚 Need Help?

Check these files:
- `QUICK_DEPLOY.md` - Quick reference
- `GITHUB_DEPLOYMENT.md` - Detailed help
- `DEPLOYMENT_CHECKLIST.md` - Verification
- `GITHUB_PUBLISHING_GUIDE.md` - Step-by-step

---

## ✨ Summary

| Step | Command | Time |
|------|---------|------|
| 1 | `cd c:\Users\Link\Desktop\iav-hassan-ii-react` | < 1 sec |
| 2 | `npm install` | 2-5 min |
| 3 | `npm run build` | 1-2 min |
| 4 | `npm run deploy` | 30-60 sec |
| 5 | Visit site | Wait 1-2 min |

**Total:** ~5-10 minutes to go LIVE!

---

**Ready?** Start with Step 1! 🚀
