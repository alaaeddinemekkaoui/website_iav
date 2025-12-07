# 🌾 IAV Hassan II - University Website

> Modern, responsive university website for Institut Agronomique et Vétérinaire Hassan II

[![Website](https://img.shields.io/badge/Website-Live-brightgreen)](https://alaaeddinemekkaoui.github.io/website_iav/)
[![React](https://img.shields.io/badge/React-18.2-blue)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## 📱 Live Demo

**Visit the live website:** [https://alaaeddinemekkaoui.github.io/website_iav/](https://alaaeddinemekkaoui.github.io/website_iav/)

## ✨ Features

### 🎯 Comprehensive University Platform
- **Interactive Hero Section** - Eye-catching banner with image slider
- **Academic Domains** - 6 specialized departments with full descriptions
- **Event Agenda** - Upcoming seminars, workshops, and conferences
- **News & Events** - Dynamic news feed with category filtering
- **Institutional Story** - Mission, vision, values, and interactive timeline
- **Rankings** - Recognition and statistics display
- **Strategic Partnerships** - National and international collaborations

### 🌐 Bilingual Support
- **French & English** - Complete translations for all content
- **Language Toggle** - Easy switching in navbar
- **Localized Data** - News, events, programs in both languages
- **Locale-aware Formatting** - Dates formatted per language

### 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Hamburger menu for mobile
- Smooth animations and transitions
- Touch-friendly interface

### ⚡ Performance Optimized
- React 18 with hooks
- Code splitting
- Optimized images
- CSS-in-JS with framer-motion
- Fast page loads

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18.2** | UI framework |
| **React Router 6** | Navigation & routing |
| **Framer Motion** | Animations & transitions |
| **React Intersection Observer** | Scroll animations |
| **Axios** | HTTP requests |
| **React Scripts** | Build tooling |

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- npm 6+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/alaaeddinemekkaoui/website_iav.git
cd website_iav

# Install dependencies
npm install

# Start development server
npm start
```

The site will open at `http://localhost:3000`

### Building for Production

```bash
# Create optimized build
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## 📦 Project Structure

```
src/
├── components/
│   ├── Navbar/              # Navigation header
│   ├── Hero/                # Main banner section
│   ├── Domains/             # Academic programs
│   ├── Agenda/              # Events calendar
│   ├── NewsEvents/          # News feed
│   ├── Story/               # Mission, vision, timeline
│   ├── Rankings/            # Rankings & stats
│   ├── Partnerships/        # Partner organizations
│   └── Footer/              # Footer section
├── context/
│   └── LanguageContext.js   # Language state management
├── data/
│   ├── translations.js      # FR/EN translations
│   ├── news.json            # News articles
│   ├── events.json          # Upcoming events
│   ├── domains-with-people.json  # Academic programs
│   ├── partnerships.json    # Partner data
│   ├── rankings-real.json   # Rankings data
│   └── content.js           # Mission, vision, timeline
├── pages/                   # Route pages
├── styles/
│   └── global.css          # Global styles
└── App.jsx                 # Root component
```

## 🌍 Sections

### 1. **Navbar** 
- Responsive navigation with dropdown menus
- Language toggle (FR/EN)
- Contact information
- Mobile hamburger menu

### 2. **Hero**
- Full-width image slider
- Animated text overlays
- Call-to-action buttons
- Scroll indicator

### 3. **Domains** 
6 academic programs:
- Agronomy & Crop Sciences
- Veterinary Medicine
- Environmental Sciences
- Food Science & Technology
- Agricultural Economics
- Research & Innovation

### 4. **Agenda**
- Categorized events (Seminars, Workshops, Conferences)
- Featured upcoming event
- Event details and location
- Category filtering

### 5. **News & Events**
- Latest news articles
- Featured story highlight
- Category filtering
- Date sorting

### 6. **Story**
- Mission & Vision statements
- 4 core values
- Interactive timeline (1965-2023)
- Animated milestones

### 7. **Rankings**
- Recognition highlights
- Key statistics
- Institutional achievements

### 8. **Partnerships**
- National partners (4)
- International partners (8)
- Collaboration benefits

### 9. **Footer**
- Contact information
- Quick links
- Newsletter signup
- Social media links

## 🌐 Multilingual Support

All content available in:
- 🇫🇷 **Français** (French)
- 🇬🇧 **English**

Switch languages using the toggle in the navbar.

## 📱 Responsive Breakpoints

| Device | Width |
|--------|-------|
| Mobile | < 768px |
| Tablet | 768px - 1024px |
| Desktop | > 1024px |

## 🎨 Branding Colors

- **Primary Red**: `#c41e3a`
- **Primary Green**: `#2d7a2d`
- **Accent Dark**: `#1a1a1a`
- **Background**: `#f8f9fa`

## 📄 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Main landing page with all sections |
| `/events` | Events | Full events listing page |
| `/news` | News | Full news archive |
| `/domains` | Domains | Full academic programs |
| `/partnerships` | Partnerships | All partners and collaborations |

## 🚀 Deployment

### GitHub Pages (Recommended)

```bash
# Deploy with one command
npm run deploy

# Live at: https://alaaeddinemekkaoui.github.io/website_iav/
```

See **QUICK_DEPLOY.md** for quick deployment guide.

### Other Platforms

The `build/` folder can be deployed to:
- Vercel
- Netlify
- AWS S3
- Any static host

## 📝 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Deploy to GitHub Pages
npm run deploy
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```
REACT_APP_API_URL=https://api.example.com
REACT_APP_CONTACT_EMAIL=contact@iav.ac.ma
```

### GitHub Pages URL

Update in `package.json`:

```json
"homepage": "https://alaaeddinemekkaoui.github.io/website_iav/"
```

## 📚 Documentation

- **QUICK_DEPLOY.md** - Fast deployment guide
- **GITHUB_DEPLOYMENT.md** - Detailed deployment instructions
- **DEPLOYMENT_CHECKLIST.md** - Pre/post deployment checklist
- **DESIGN_GUIDE.md** - Design system and components
- **IMPLEMENTATION_GUIDE.md** - Development guide

## 🐛 Known Issues

- Timeline animations may stutter on older mobile devices
- Some older browsers may not support CSS Grid

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -m 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💼 Author

**Alaa Eddine Mekkaoui**
- GitHub: [@alaaeddinemekkaoui](https://github.com/alaaeddinemekkaoui)
- Repository: [website_iav](https://github.com/alaaeddinemekkaoui/website_iav)

## 📞 Contact

- **Email**: contact@iav.ac.ma
- **Website**: [https://alaaeddinemekkaoui.github.io/website_iav/](https://alaaeddinemekkaoui.github.io/website_iav/)
- **Location**: Agadir, Morocco

## 🙏 Acknowledgments

- Institut Agronomique et Vétérinaire Hassan II
- React and open-source community
- Design inspiration from UM6P

## 📊 Performance

- **Lighthouse Score**: 90+
- **Page Load Time**: < 2 seconds
- **Mobile Friendly**: Yes ✓
- **SEO Optimized**: Yes ✓

---

**Ready to get started?**

```bash
npm install && npm start
```

For deployment, see **QUICK_DEPLOY.md**

---

*Last updated: December 2025*
