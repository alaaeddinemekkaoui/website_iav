# Quick Deploy to GitHub Pages

## One-Command Deployment

If you've already set up your GitHub repository and have all dependencies installed, deploying is simple:

```bash
npm run deploy
```

That's it! The site will be live at: **https://alaaeddinemekkaoui.github.io/website_iav/**

---

## Complete Setup (First Time)

If you're setting up for the first time, run these commands from your project directory:

```bash
# 1. Install dependencies
npm install

# 2. Test build locally
npm run build

# 3. Deploy
npm run deploy
```

---

## What Gets Deployed

The `npm run deploy` command:

1. ✅ Builds your React app (`npm run build`)
2. ✅ Creates optimized production files in `/build`
3. ✅ Uploads to `gh-pages` branch on GitHub
4. ✅ GitHub serves the site at your GitHub Pages URL

---

## Verify Deployment

After running `npm run deploy`:

1. **Wait 1-2 minutes** for GitHub to process
2. **Visit:** https://alaaeddinemekkaoui.github.io/website_iav/
3. **Check your repo settings:**
   - Go to Settings → Pages
   - Source should be `gh-pages` branch
   - Domain shows your URL

---

## Making Updates

After the initial deployment, to update your live site:

```bash
# 1. Make code changes
# 2. Commit to git
git add .
git commit -m "Your message"
git push origin main

# 3. Deploy update
npm run deploy
```

---

## Troubleshooting

**Site shows 404?**
- Clear browser cache
- Wait 2-3 minutes
- Check Settings → Pages pointing to `gh-pages`
- Verify `package.json` has correct `homepage`

**Styles/images broken?**
- Check they load with relative paths `/path/to/file`
- Rebuild: `npm run build && npm run deploy`

**Deployment command fails?**
- Check internet connection
- Verify GitHub credentials: `git config --global user.email "your-email@example.com"`
- Try: `npm install` then `npm run deploy`

---

## Configuration Summary

| Setting | Value |
|---------|-------|
| Repository | https://github.com/alaaeddinemekkaoui/website_iav |
| Live Site | https://alaaeddinemekkaoui.github.io/website_iav/ |
| Deploy Branch | `gh-pages` (auto-created) |
| Source Branch | `main` |
| Deploy Command | `npm run deploy` |
| Build Command | `npm run build` |

---

## Environment Check

Before deploying, verify:

```bash
# Check Node version (should be 14+)
node --version

# Check npm version (should be 6+)
npm version

# Verify dependencies installed
npm list react react-dom react-router-dom framer-motion
```

---

For detailed troubleshooting and advanced setup, see **GITHUB_DEPLOYMENT.md**

---

**Ready to deploy?** Run: `npm run deploy`
