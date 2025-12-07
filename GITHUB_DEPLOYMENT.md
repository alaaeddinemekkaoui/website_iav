# GitHub Deployment Guide

This guide explains how to publish the IAV Hassan II website on GitHub Pages.

## Prerequisites

- Node.js and npm installed
- Git installed and configured
- A GitHub account
- Repository already created: `website_iav`

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Build the Project

Test the build locally before deploying:

```bash
npm run build
```

This creates a `build/` folder with optimized production files.

### 3. Deploy to GitHub Pages

Run the deploy command:

```bash
npm run deploy
```

This command:
- Runs `npm run build` automatically (via `predeploy` script)
- Pushes the `build/` folder contents to the `gh-pages` branch
- Publishes your site at: **https://alaaeddinemekkaoui.github.io/website_iav/**

## Verification

After deployment:

1. **Check GitHub Pages Settings:**
   - Go to repository: https://github.com/alaaeddinemekkaoui/website_iav
   - Settings → Pages
   - Verify source is set to `gh-pages` branch
   - Verify custom domain (if applicable)

2. **Visit Your Live Site:**
   - https://alaaeddinemekkaoui.github.io/website_iav/
   - Wait 1-2 minutes for GitHub to process the deployment

3. **Check Deployment Status:**
   - Go to repository
   - Click "Deployments" tab
   - Review deployment history and logs

## Common Issues & Solutions

### Issue: Site shows 404 error

**Solution:**
1. Verify `homepage` in `package.json` is correct: `"homepage": "https://alaaeddinemekkaoui.github.io/website_iav/"`
2. Check GitHub Pages settings are pointing to `gh-pages` branch
3. Wait 2-3 minutes after deployment for changes to propagate
4. Clear browser cache (Ctrl+Shift+Delete)

### Issue: Styles/images not loading

**Solution:**
- Ensure all image paths use relative paths starting with `/`
- Check that CSS imports use relative paths
- Rebuild and redeploy: `npm run build && npm run deploy`

### Issue: Deployment fails

**Solution:**
1. Check internet connection
2. Verify Git credentials: `git config --global user.email "your-email@example.com"`
3. Clear node_modules: `rm -rf node_modules && npm install`
4. Try deployment again: `npm run deploy`

## Continuous Deployment (Optional)

To automate deployments when you push to GitHub, set up GitHub Actions:

1. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x]
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
    
    - name: Install dependencies
      run: npm install
    
    - name: Build project
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./build
```

2. Push this file to your repository
3. Subsequent pushes to `main` will automatically deploy

## Current Configuration

- **Repository:** https://github.com/alaaeddinemekkaoui/website_iav
- **Homepage URL:** https://alaaeddinemekkaoui.github.io/website_iav/
- **Build tool:** React Scripts
- **Node version:** 18.x (recommended)
- **Deploy command:** `npm run deploy`

## Rollback Instructions

If you need to revert to a previous version:

1. Find the commit hash of the version you want:
   ```bash
   git log --oneline
   ```

2. Reset to that commit:
   ```bash
   git reset --hard <commit-hash>
   ```

3. Redeploy:
   ```bash
   npm run deploy
   ```

## Monitoring & Maintenance

- Check GitHub Pages Settings regularly for any issues
- Review deployment history in repository Deployments tab
- Monitor site performance using GitHub's built-in analytics
- Keep dependencies updated: `npm outdated`

## Support & Resources

- GitHub Pages Docs: https://docs.github.com/en/pages
- gh-pages npm package: https://www.npmjs.com/package/gh-pages
- React deployment guide: https://create-react-app.dev/deployment/
