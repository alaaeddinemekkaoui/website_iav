# Installation & Setup Guide - IAV Hassan II Website

## Prerequisites

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **Git**: For version control

## Step-by-Step Installation

### 1. Clone the Repository

```bash
cd your-projects-folder
git clone <repository-url>
cd iav-hassan-ii-react
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`:
- React & React DOM
- React Router
- Framer Motion (animations)
- React Intersection Observer (scroll animations)
- Axios (HTTP requests)
- And other dependencies

### 3. Start Development Server

```bash
npm start
```

The application will automatically open at `http://localhost:3000`.

### 4. Project Structure

After installation, your project will have this structure:

```
iav-hassan-ii-react/
├── node_modules/          # All dependencies (auto-generated)
├── public/
│   ├── index.html         # Main HTML file
│   ├── favicon.ico        # Website icon
│   └── assets/
│       ├── images/        # Images (placeholder URLs used initially)
│       └── videos/        # Video files
├── src/
│   ├── components/        # Reusable components
│   ├── data/              # JSON data files
│   ├── styles/            # Global CSS
│   ├── App.js             # Main app component
│   └── index.js           # React entry point
├── package.json           # Project configuration
├── package-lock.json      # Dependency lock file
└── README.md             # Documentation
```

## Available Scripts

In the project directory, you can run:

### `npm start`
- Runs the app in development mode
- Opens [http://localhost:3000](http://localhost:3000) in your browser
- Page reloads when you make changes
- Shows lint errors in the console

### `npm build`
- Builds the app for production to the `build` folder
- Correctly bundles React in production mode
- Optimizes the build for the best performance

### `npm test`
- Launches the test runner
- Runs all test files in watch mode

### `npm eject`
⚠️ **Warning**: This is a one-way operation. Once you eject, you can't go back!

## Configuration

### Environment Variables

Create a `.env` file in the root directory (optional):

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_SITE_NAME=IAV Hassan II
```

Access them in code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Customization Guide

### 1. Update Logo & Branding

Edit `src/components/Navbar/Navbar.jsx`:
```jsx
<Link to="/" className="nav-logo">
  <i className="fas fa-leaf"></i>
  <span>IAV Hassan II</span>
</Link>
```

### 2. Change Brand Colors

Edit `src/styles/global.css`:
```css
:root {
  --primary-green: #2d7a2d;    /* Change to your color */
  --primary-blue: #1e5a8e;     /* Change to your color */
  /* ... more colors */
}
```

### 3. Update Content

**Events** - Edit `src/data/events.json`:
```json
{
  "id": 1,
  "title": "Your Event Name",
  "date": "2025-12-15",
  "time": "10:00 AM - 2:00 PM",
  "category": "seminar",
  "description": "Event description",
  "location": "Event location",
  "image": "/assets/images/events/your-image.jpg"
}
```

**News** - Edit `src/data/news.json`:
```json
{
  "id": 1,
  "title": "News Title",
  "date": "2025-11-28",
  "category": "achievement",
  "featured": true,
  "image": "/assets/images/news/your-image.jpg",
  "excerpt": "Short summary",
  "content": "Full article content"
}
```

**Domains** - Edit `src/data/domains.json`:
```json
{
  "id": 1,
  "title": "Domain Name",
  "icon": "fa-leaf",
  "description": "Domain description",
  "programs": ["Program 1", "Program 2"],
  "color": "#2d7a2d"
}
```

**Partners** - Edit `src/data/partners.json`:
```json
{
  "id": 1,
  "name": "Partner Name",
  "logo": "/assets/images/partners/logo.png",
  "category": "research"
}
```

### 4. Add Images

1. Place images in `public/assets/images/`
2. Update image paths in JSON files:
   ```json
   "image": "/assets/images/folder/filename.jpg"
   ```

### 5. Update Contact Information

Edit `src/components/Footer/Footer.jsx`:
```jsx
<div className="info-item">
  <i className="fas fa-phone"></i>
  <div>
    <span>+212 (0)5 3754 6000</span>  {/* Update phone */}
  </div>
</div>
<div className="info-item">
  <i className="fas fa-envelope"></i>
  <div>
    <a href="mailto:contact@iavhassan2.ac.ma">  {/* Update email */}
      contact@iavhassan2.ac.ma
    </a>
  </div>
</div>
```

## Adding New Components

### Template for New Component

Create a new component file (e.g., `src/components/MyComponent/MyComponent.jsx`):

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './MyComponent.css';

const MyComponent = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="my-component">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Your content */}
        </motion.div>
      </div>
    </section>
  );
};

export default MyComponent;
```

Create corresponding CSS file (`src/components/MyComponent/MyComponent.css`):

```css
.my-component {
  padding: 80px 20px;
  background: white;
}

.my-component .container {
  max-width: 1200px;
  margin: 0 auto;
}
```

Import in `src/App.js`:

```jsx
import MyComponent from './components/MyComponent/MyComponent';

function App() {
  return (
    <>
      <Navbar />
      <MyComponent />  {/* Add your component */}
      <Footer />
    </>
  );
}
```

## Deployment

### Deploy to Netlify

1. Create account at [netlify.com](https://netlify.com)
2. Connect your Git repository
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

### Deploy to Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Connect your Git repository
3. Vercel auto-detects React and configures everything
4. Deploy!

### Deploy to GitHub Pages

1. Update `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/iav-hassan-ii-react"
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Troubleshooting

### Port 3000 Already in Use

```bash
# On Mac/Linux:
lsof -i :3000
kill -9 <PID>

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working

- Clear browser cache (Ctrl+Shift+Delete)
- Restart development server: `npm start`

### Build Fails

- Check Node version: `node -v`
- Update Node if needed
- Run: `npm cache clean --force`
- Try again: `npm install && npm start`

## Performance Optimization

### Image Optimization

- Use WebP format for modern browsers
- Compress images: [tinypng.com](https://tinypng.com)
- Lazy load images with Intersection Observer

### Code Splitting

Already implemented via React Router and dynamic imports.

### Bundle Analysis

```bash
npm install --save-dev source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

## Security

- Keep dependencies updated: `npm audit fix`
- Use HTTPS for production
- Validate all user inputs
- Don't commit sensitive data to Git

## Learn More

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Framer Motion](https://www.framer.com/motion)
- [Create React App](https://create-react-app.dev)

## Support

For issues or questions:
1. Check the README.md
2. Review component documentation
3. Check console for error messages
4. Contact development team

---

**Happy coding! 🚀**
