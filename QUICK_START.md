# 🚀 Quick Start Guide - IAV Hassan II Website

## In 3 Steps

### Step 1: Install Dependencies
```bash
cd c:\Users\Link\Desktop\iav-hassan-ii-react
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Open in Browser
- Automatically opens at: `http://localhost:3000`
- Hot reload enabled (changes update instantly)

---

## 📖 Main Sections

| Section | Route | Features |
|---------|-------|----------|
| **Hero** | Home | Image slider, CTAs, animations |
| **Domains** | Home | 6 academic domains, hover effects |
| **Agenda** | Home | Events with filtering by category |
| **News** | Home | Featured stories, news grid |
| **Story** | Home | Mission, values, timeline |
| **Rankings** | Home | Rankings & statistics |
| **Partnerships** | Home | Partner grid, information |
| **About** | /about | About page (placeholder) |
| **Contact** | /contact | Contact page (placeholder) |

---

## 🎨 Customization Quick Links

### Change Events
**File**: `src/data/events.json`
- Add/edit/remove events
- Categories: seminar, workshop, conference

### Change News
**File**: `src/data/news.json`
- Update articles and featured story
- Categories: achievement, news, partnership, program, sustainability

### Change Domains
**File**: `src/data/domains.json`
- Update academic domains
- Change icons and descriptions

### Change Partners
**File**: `src/data/partners.json`
- Add/remove partner organizations
- Categorize by type

### Change Colors
**File**: `src/styles/global.css` (Lines 6-13)
```css
--primary-green: #2d7a2d;     /* Main brand color */
--primary-blue: #1e5a8e;      /* Secondary color */
--accent-teal: #0d7a66;       /* Accent color */
```

### Update Contact Info
**File**: `src/components/Footer/Footer.jsx`
- Phone, email, address, social links

### Change Logo Text
**File**: `src/components/Navbar/Navbar.jsx` (Line 35)
```jsx
<span>Your Institution Name</span>
```

---

## 📁 Important Files Overview

```
src/
├── App.js                    ← Main app file, add components here
├── styles/
│   └── global.css           ← Global colors, fonts, utilities
├── components/
│   ├── Navbar/Navbar.jsx   ← Navigation & logo
│   ├── Hero/Hero.jsx       ← Hero section with slider
│   ├── Domains/            ← Academic domains
│   ├── Agenda/             ← Events section
│   ├── NewsEvents/         ← News & stories
│   ├── Story/              ← Timeline & mission
│   ├── Rankings/           ← Rankings display
│   ├── Partnerships/       ← Partners grid
│   └── Footer/Footer.jsx   ← Footer with contact
└── data/
    ├── events.json         ← Events data
    ├── news.json          ← News articles
    ├── domains.json       ← Academic domains
    ├── partners.json      ← Partner list
    └── content.js         ← Mission, vision, timeline
```

---

## 🛠️ Common Tasks

### Add New Event
1. Open `src/data/events.json`
2. Add new object:
```json
{
  "id": 7,
  "title": "Event Name",
  "date": "2025-12-25",
  "time": "10:00 AM",
  "category": "seminar",
  "description": "Description here",
  "location": "Location here",
  "image": "/assets/images/events/image.jpg"
}
```

### Add New Domain
1. Open `src/data/domains.json`
2. Add new object with icon from Font Awesome (fa-*)

### Update Contact Email
1. Open `src/components/Footer/Footer.jsx`
2. Find and update email addresses

### Add Social Media Links
1. Open `src/components/Footer/Footer.jsx`
2. Update social link URLs

---

## 🎯 Page Structure

```
Home Page
├── Navbar (sticky)
├── Hero (image slider)
├── Domains (6 cards)
├── Agenda (events with filter)
├── NewsEvents (featured + grid)
├── Story (mission + timeline)
├── Rankings (stats)
├── Partnerships (partner grid)
└── Footer (contact + newsletter)
```

---

## 🔥 Key Features

- ✅ **Responsive**: Works on all devices
- ✅ **Fast**: Optimized performance
- ✅ **Animated**: Smooth transitions
- ✅ **Easy to Update**: Simple JSON files
- ✅ **Professional**: Modern design
- ✅ **Accessible**: Proper HTML structure

---

## 🚢 Deploy When Ready

### Netlify (Easiest)
```bash
npm run build
# Upload 'build' folder to Netlify
```

### Vercel
```bash
npm run build
# Connect GitHub repo to Vercel
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
npm run build
npm run deploy
```

---

## 📞 Help & Docs

| Document | Purpose |
|----------|---------|
| `README.md` | Full project documentation |
| `SETUP.md` | Installation & customization guide |
| `COMPLETION_REPORT.md` | Project details & features |
| This file | Quick reference |

---

## ⚡ Commands Reference

```bash
# Start development
npm start

# Build for production
npm run build

# Run tests
npm test

# Clear cache
npm cache clean --force

# Reinstall all packages
rm -r node_modules && npm install
```

---

## 🎨 Font Awesome Icons

Available for use in data files:

**Domains**: `fa-leaf`, `fa-heart`, `fa-tree`, `fa-flask`, `fa-chart-line`, `fa-microscope`

**Other**: `fa-calendar-alt`, `fa-clock`, `fa-map-marker-alt`, `fa-envelope`, `fa-phone`, `fa-facebook-f`, `fa-twitter`, `fa-linkedin-in`, `fa-instagram`

Full list: [fontawesome.com](https://fontawesome.com)

---

## ✨ Pro Tips

1. **Always `npm install`** before starting for first time
2. **Use JSON files** for content (easier to manage)
3. **Test on mobile** - use Chrome DevTools (F12)
4. **Keep animations smooth** - don't add too many
5. **Optimize images** - use tools like TinyPNG
6. **Update regularly** - keep npm packages current
7. **Test before deploy** - check all links work

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | Kill process or use different port |
| npm install fails | Delete node_modules, try again |
| Page won't load | Check browser console for errors |
| Styles not updating | Hard refresh (Ctrl+Shift+R) |
| Images not showing | Check path in JSON matches public folder |

---

## 📱 Test Responsive Design

In Chrome:
1. Press `F12` to open DevTools
2. Click device toggle (top left)
3. Select different devices to test

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Framer Motion](https://www.framer.com/motion)
- [Tailwind CSS](https://tailwindcss.com) (for future CSS)

---

**That's it! You're ready to go! 🚀**

Any questions? Check the full documentation files or review the code comments.

Happy coding! 😊
