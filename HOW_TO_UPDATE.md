# 📝 How to Update Your Website

Your website is deployed on GitHub Pages. Here's how to make updates:

---

## 🎯 Three Ways to Update

### Method 1: Automatic (Easiest - Recommended)
No need to run any deploy command manually!

```bash
# 1. Make code changes
# (edit files in your editor)

# 2. Commit changes
git add .
git commit -m "Update: description of changes"

# 3. Push to GitHub
git push origin main
```

**That's it!** GitHub Actions automatically:
- Detects the push
- Builds your project
- Deploys to GitHub Pages
- Site updates in 1-2 minutes ✅

---

### Method 2: Manual Deploy (If you want to control timing)
```bash
# 1. Make code changes
# (edit files in your editor)

# 2. Commit changes
git add .
git commit -m "Update: description of changes"

# 3. Push to GitHub
git push origin main

# 4. Deploy manually
npm run deploy
```

**Result:** Changes live in 1-2 minutes

---

### Method 3: Local Testing First (Most Careful)
```bash
# 1. Make code changes
# (edit files in your editor)

# 2. Test locally
npm start
# Visit http://localhost:3000 in browser
# Test your changes

# 3. Stop local server (Ctrl+C)

# 4. Commit changes
git add .
git commit -m "Update: description of changes"

# 5. Push to GitHub
git push origin main

# 6. GitHub Actions auto-deploys
# OR manually: npm run deploy
```

**Result:** Tested and live changes ✅

---

## 📝 Common Updates

### Update Text/Content
```bash
# 1. Edit the content file
# Example: src/data/content.js or data/news.json

# 2. Commit and push
git add .
git commit -m "Update: changed mission statement"
git push origin main

# 3. Site updates automatically ✅
```

### Add News Article
```bash
# 1. Edit: src/data/news.json
# Add new entry with title_fr, excerpt_fr, content_fr fields

# 2. Commit and push
git add .
git commit -m "Add: new news article about..."
git push origin main

# 3. Site updates automatically ✅
```

### Update Event
```bash
# 1. Edit: src/data/events.json
# Add/edit event with title_fr, description_fr, location_fr fields

# 2. Commit and push
git add .
git commit -m "Update: new event added"
git push origin main

# 3. Site updates automatically ✅
```

### Change Styles
```bash
# 1. Edit CSS files in src/styles/ or src/components/*/

# 2. Test locally
npm start
# Check changes at http://localhost:3000

# 3. Commit and push
git add .
git commit -m "Style: updated colors/layout"
git push origin main

# 4. Site updates automatically ✅
```

### Update Component
```bash
# 1. Edit React component in src/components/*/

# 2. Test locally
npm start
# Check changes at http://localhost:3000

# 3. Commit and push
git add .
git commit -m "Feature: added new section"
git push origin main

# 4. Site updates automatically ✅
```

---

## 🔄 Update Workflow

```
Edit Files
    ↓
Test (optional: npm start)
    ↓
Commit (git add . && git commit -m "message")
    ↓
Push (git push origin main)
    ↓
GitHub Actions Builds
    ↓
GitHub Actions Deploys
    ↓
Site Updates (1-2 minutes)
    ↓
✅ LIVE
```

---

## 📊 Quick Reference

| Action | Command |
|--------|---------|
| See changes locally | `npm start` |
| Stop local server | `Ctrl+C` |
| Check git status | `git status` |
| Add all changes | `git add .` |
| Commit changes | `git commit -m "message"` |
| Push to GitHub | `git push origin main` |
| Manual deploy | `npm run deploy` |
| See deployment logs | GitHub → Deployments tab |

---

## ✅ Best Practices

### 1. Use Descriptive Commit Messages
```bash
# Good ✅
git commit -m "Update: added new event in December"

# Bad ❌
git commit -m "update"
```

### 2. Make Small, Focused Commits
```bash
# Good ✅
git add src/data/news.json
git commit -m "Add: new news article"

# Then later
git add src/styles/global.css
git commit -m "Style: update button colors"

# Bad ❌
git add .
git commit -m "various updates"
```

### 3. Test Before Pushing
```bash
# Always test locally first
npm start
# Visit http://localhost:3000
# Check everything works

# Then commit and push
```

### 4. Watch the Deployment
```bash
# After pushing, check:
# GitHub → Deployments tab
# See build and deployment status
# Wait 1-2 minutes for live update
```

---

## 🎯 Example: Update News Feed

### Step 1: Edit news file
```bash
# Open: src/data/news.json
# Add new entry:
{
  "id": 7,
  "title": "New Research Center Opened",
  "title_fr": "Nouveau centre de recherche ouvert",
  "date": "2025-12-07",
  ...
}
```

### Step 2: Test locally
```bash
npm start
# Visit http://localhost:3000
# Verify news article appears
# Check French version too
# Ctrl+C to stop
```

### Step 3: Commit and push
```bash
git add src/data/news.json
git commit -m "Add: new news article about research center"
git push origin main
```

### Step 4: Wait for deployment
- GitHub Actions starts automatically
- Takes ~1-2 minutes
- Check Deployments tab to see progress

### Step 5: Verify live
```
Visit: https://alaaeddinemekkaoui.github.io/website_iav/
Scroll to News section
See your new article ✅
```

---

## 🆘 Common Issues

### Issue: Changes not showing
```bash
# 1. Make sure you pushed
git push origin main

# 2. Check if deployment is still running
# GitHub → Deployments tab

# 3. Clear browser cache
# Ctrl+Shift+Delete

# 4. Hard refresh
# Ctrl+F5 or Cmd+Shift+R
```

### Issue: Local changes not reflecting
```bash
# 1. Stop dev server if running
# Ctrl+C

# 2. Start fresh
npm start

# 3. Check file was saved
# Look at file modification time
```

### Issue: Deployment failed
```bash
# 1. Check GitHub Actions logs
# GitHub → Actions tab → Latest workflow

# 2. View error details

# 3. Common fixes:
# - Check syntax of JSON files
# - Make sure no console errors
# - Verify imports are correct

# 4. Fix the issue and push again
```

---

## 📱 Edit Without Touching Code

If you only want to update content (text, news, events), you can edit directly on GitHub:

### Via GitHub Web Editor
1. Go to: https://github.com/alaaeddinemekkaoui/website_iav
2. Click on file to edit (e.g., `src/data/news.json`)
3. Click pencil icon ✏️
4. Make changes
5. Click "Commit changes"
6. Auto-deploys!

### Via GitHub Desktop App
1. Clone repository
2. Make edits
3. Commit
4. Push

---

## 🔄 Update Schedule Recommendations

| Change Type | Frequency | Method |
|------------|-----------|--------|
| News/Events | Weekly | Edit JSON + push |
| Content | Monthly | Edit + commit + push |
| Design | As needed | Edit CSS + test + push |
| Features | As needed | Edit component + test + push |

---

## 📊 Deployment Monitoring

### Check deployment status
1. Go to: https://github.com/alaaeddinemekkaoui/website_iav
2. Click "Deployments" tab
3. See all deployments and their status
4. Click on a deployment to see logs

### Check GitHub Actions
1. Go to: https://github.com/alaaeddinemekkaoui/website_iav
2. Click "Actions" tab
3. See all build runs
4. Click on a run to see build logs

---

## 💡 Pro Tips

### Tip 1: Batch Similar Changes
```bash
# Instead of multiple commits
git add src/data/news.json
git add src/data/events.json
git commit -m "Update: news and events"
git push origin main
```

### Tip 2: Keep Commits Organized
```bash
# Different commits for different types
git add src/data/
git commit -m "Content: updated news"
git push origin main

# Then
git add src/styles/
git commit -m "Style: updated colors"
git push origin main
```

### Tip 3: Use Branches for Big Changes
```bash
# Create a branch for testing
git checkout -b new-feature

# Make changes and test
npm start

# Commit
git add .
git commit -m "Add: new feature"

# Merge to main when ready
git checkout main
git merge new-feature
git push origin main
```

### Tip 4: Review Before Committing
```bash
# See what changed
git status
git diff

# Only add what you want
git add specific-file.js
git commit -m "Clear message"
```

---

## 🎯 Update Checklist

Before pushing:
- [ ] Made your changes
- [ ] Tested locally (if code change)
- [ ] No console errors
- [ ] File syntax is correct (especially JSON)
- [ ] Bilingual content (French & English)

After pushing:
- [ ] Saw push confirmation
- [ ] GitHub Actions started
- [ ] Deployment completed
- [ ] Visited live site
- [ ] Verified changes are live

---

## 📚 Related Documentation

For more details, see:
- `QUICK_DEPLOY.md` - Quick command reference
- `GITHUB_DEPLOYMENT.md` - Deployment details
- `GITHUB_README.md` - Project structure

---

## ✨ Summary

Updating is simple:

```bash
# 1. Make changes
# (edit files in your editor)

# 2. Commit
git add .
git commit -m "Update: description"

# 3. Push
git push origin main

# 4. Auto-deploys in 1-2 minutes ✅
```

That's it! Your changes are live!

---

*Last updated: December 7, 2025*
