# GitHub Publishing Checklist

Complete this checklist before and after deploying to GitHub Pages.

## Before Deployment ✓

- [ ] **Code Review**
  - [ ] All components working locally (`npm start`)
  - [ ] No console errors or warnings
  - [ ] Responsive design tested on mobile/tablet
  - [ ] All links working correctly
  - [ ] Images loading properly

- [ ] **Dependencies**
  - [ ] Run `npm install` (all dependencies installed)
  - [ ] `package.json` has `"homepage"` field set correctly
  - [ ] `gh-pages` package is in devDependencies
  - [ ] Node version compatible (18.x recommended)

- [ ] **Build Test**
  - [ ] Run `npm run build` successfully
  - [ ] No build errors or warnings
  - [ ] `build/` folder created
  - [ ] Test build locally if possible

- [ ] **Git Configuration**
  - [ ] Repository created on GitHub (website_iav)
  - [ ] Git initialized locally: `git init`
  - [ ] Remote added: `git remote add origin https://github.com/alaaeddinemekkaoui/website_iav.git`
  - [ ] Initial commit created: `git add . && git commit -m "Initial commit"`
  - [ ] Pushed to GitHub: `git push -u origin main`

- [ ] **Environment**
  - [ ] `.gitignore` properly configured
  - [ ] No sensitive data in code (API keys, tokens)
  - [ ] Public assets properly referenced
  - [ ] All environment variables documented

## Deployment Commands

```bash
# 1. Install dependencies
npm install

# 2. Test build locally
npm run build

# 3. Deploy to GitHub Pages
npm run deploy

# 4. Verify deployment
# Visit: https://alaaeddinemekkaoui.github.io/website_iav/
```

## After Deployment ✓

- [ ] **GitHub Pages Configuration**
  - [ ] Go to: Settings → Pages
  - [ ] Verify source branch is `gh-pages`
  - [ ] Verify domain is correct
  - [ ] No errors shown in Settings

- [ ] **Live Site Verification**
  - [ ] Website loads at: https://alaaeddinemekkaoui.github.io/website_iav/
  - [ ] All pages accessible
  - [ ] Responsive design working
  - [ ] All images loading
  - [ ] All links functional
  - [ ] Language toggle (FR/EN) working
  - [ ] Forms submitting correctly (if any)

- [ ] **Performance Check**
  - [ ] Page loads within 3 seconds
  - [ ] No 404 errors in console
  - [ ] No CORS errors
  - [ ] Animations smooth at 60 FPS

- [ ] **Browser Compatibility**
  - [ ] Chrome ✓
  - [ ] Firefox ✓
  - [ ] Safari ✓
  - [ ] Edge ✓
  - [ ] Mobile browsers ✓

- [ ] **Repository Status**
  - [ ] All code committed to `main` branch
  - [ ] `gh-pages` branch auto-created
  - [ ] No uncommitted changes
  - [ ] README.md present and accurate
  - [ ] LICENSE included (if applicable)

## First-Time Setup Commands

If this is your first deployment, run these commands in order:

```bash
# 1. Navigate to project directory
cd c:\Users\Link\Desktop\iav-hassan-ii-react

# 2. Install dependencies
npm install

# 3. Initialize git (if not already done)
git init

# 4. Add all files
git add .

# 5. Create initial commit
git commit -m "Initial commit: IAV Hassan II website"

# 6. Add GitHub remote
git remote add origin https://github.com/alaaeddinemekkaoui/website_iav.git

# 7. Push to main branch
git branch -M main
git push -u origin main

# 8. Deploy to GitHub Pages
npm run deploy

# 9. Verify at: https://alaaeddinemekkaoui.github.io/website_iav/
```

## Subsequent Updates

After initial deployment, to push updates:

```bash
# 1. Make code changes
# 2. Test locally with npm start
# 3. Commit changes
git add .
git commit -m "Update: description of changes"

# 4. Push to main branch
git push origin main

# 5. Deploy to GitHub Pages
npm run deploy

# 6. Verify changes live
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| 404 Error on site | Wait 2-3 minutes, clear cache, verify `homepage` in package.json |
| Styles not loading | Check CSS paths are relative, rebuild and redeploy |
| Images missing | Verify image paths start with `/`, check public folder |
| Deployment fails | Check internet, verify git credentials, `npm install` fresh |
| Page blank/white | Check browser console for errors, verify build succeeded |

## Important Files

- **package.json** - Has `homepage` and deploy scripts
- **.gitignore** - Excludes node_modules and build folder
- **public/index.html** - Main HTML file
- **src/** - React components and styles
- **GITHUB_DEPLOYMENT.md** - Detailed deployment guide

## Support Resources

- GitHub Pages Docs: https://docs.github.com/en/pages
- gh-pages npm: https://www.npmjs.com/package/gh-pages
- Create React App Deployment: https://create-react-app.dev/deployment/
- React Router Docs: https://reactrouter.com/
