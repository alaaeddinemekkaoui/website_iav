# 🎨 Design & Styling Guidelines - IAV Hassan II Website

## Color System

### Primary Colors
```css
--primary-green: #2d7a2d;    /* Main brand color - used for buttons, links, accents */
--primary-blue: #1e5a8e;     /* Secondary brand color - used for hover states, gradients */
```

### Accent Colors
```css
--accent-teal: #0d7a66;      /* Tertiary accent - for highlights and badges */
--accent-orange: #d97706;    /* Warm accent - for featured content, warnings */
--accent-purple: #7c3aed;    /* Creative accent - for special sections */
--accent-red: #dc2626;       /* Alert color - for important notices */
```

### Neutral Colors
```css
--text-dark: #1f2937;        /* Primary text color */
--text-gray: #6b7280;        /* Secondary text color */
--text-light: #f3f4f6;       /* Light text for dark backgrounds */
--bg-white: #ffffff;         /* Main background */
--bg-light: #f8f9fa;         /* Light background sections */
--bg-dark: #0f172a;          /* Dark background (footer) */
--border-color: #e5e7eb;     /* Border and divider color */
```

### Gradients
```css
/* Primary gradient */
background: linear-gradient(135deg, #2d7a2d, #1e5a8e);

/* Light gradient */
background: linear-gradient(135deg, #f8f9fa 0%, #f0f4ff 100%);

/* Dark gradient */
background: linear-gradient(135deg, #1f2937 0%, #0f172a 100%);
```

---

## Typography

### Font Families
- **Headings**: `'Sora', sans-serif` - Modern, geometric
- **Body**: `'Inter', sans-serif` - Clean, readable

### Font Sizes
```css
h1 { font-size: clamp(2.5rem, 8vw, 4rem);   } /* 40-64px */
h2 { font-size: clamp(1.75rem, 5vw, 3.5rem); } /* 28-56px */
h3 { font-size: 1.875rem;                      } /* 30px */
h4 { font-size: 1.5rem;                        } /* 24px */
h5 { font-size: 1.25rem;                       } /* 20px */
h6 { font-size: 1rem;                          } /* 16px */
p  { font-size: 1rem;                          } /* 16px */
```

### Font Weights
- **300**: Light (rarely used)
- **400**: Regular (body text)
- **500**: Medium (emphasis)
- **600**: Semibold (labels, CTA)
- **700**: Bold (headings)
- **800**: Extra bold (hero title)

### Line Heights
```css
h1, h2, h3, h4, h5, h6 { line-height: 1.2; }  /* Tight */
p, body               { line-height: 1.6; }  /* Comfortable */
```

---

## Spacing System

### Padding
```css
.section-padding    { padding: 80px 20px; }   /* Large sections */
.section-padding-sm { padding: 40px 20px; }   /* Small sections */
.container          { padding: 0 20px;    }   /* All containers */
```

### Margins & Gaps
- **Small**: 0.5rem (8px)
- **Medium**: 1rem (16px)
- **Large**: 2rem (32px)
- **Extra Large**: 3rem (48px)

---

## Button Styles

### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, #2d7a2d, #1e5a8e);
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
}
```

### Secondary Button
```css
.btn-secondary {
  background: white;
  color: #2d7a2d;
  border: 2px solid #2d7a2d;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
}
```

### Button States
- **Normal**: Full color with shadow
- **Hover**: Slightly lighter, raised (translateY(-2px))
- **Active**: Darker shade
- **Disabled**: Lower opacity

---

## Shadow System

### Shadow Levels
```css
--shadow-sm:  0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md:  0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg:  0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl:  0 20px 25px rgba(0, 0, 0, 0.15);
```

### Usage
- **Cards**: `--shadow-md` on hover, `--shadow-sm` default
- **Buttons**: `--shadow-lg` on hover
- **Dropdowns**: `--shadow-lg`
- **Modals**: `--shadow-xl`

---

## Border Radius

```css
/* Components */
button, input, select     { border-radius: 8px;  }
cards, containers         { border-radius: 12px; }
tags, badges, pills       { border-radius: 20px; }
circles, avatars          { border-radius: 50%;  }
```

---

## Transitions & Animations

### Timing
```css
--transition-fast: 0.2s ease-in-out;
--transition-base: 0.3s ease-in-out;
--transition-slow: 0.5s ease-in-out;
```

### Common Animations
```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Bounce */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
```

---

## Component Styles

### Card Style
```css
.card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}
```

### Section Style
```css
section {
  padding: 80px 20px;
  background: white;
  overflow: hidden;
}

section:nth-child(even) {
  background: linear-gradient(135deg, #f8f9fa 0%, #f0f4ff 100%);
}
```

---

## Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
/* Default: Mobile (< 480px) */
/* Tablet: 481px - 768px */
/* Desktop: 769px - 1024px */
/* Large: > 1024px */

@media (max-width: 768px) {
  /* Tablet adjustments */
}

@media (max-width: 480px) {
  /* Mobile adjustments */
}
```

### Responsive Text
```css
h1 { font-size: clamp(2rem, 5vw, 4rem); }
h2 { font-size: clamp(1.5rem, 4vw, 3rem); }
```

### Responsive Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

---

## Accessibility

### Color Contrast
- Text on backgrounds must have at least 4.5:1 contrast ratio
- Large text (18px+) needs 3:1 ratio

### Focus States
```css
button:focus {
  outline: 2px solid #2d7a2d;
  outline-offset: 2px;
}
```

### Touch Targets
- Minimum 44x44px for interactive elements
- Mobile: 48px preferred

---

## Dark Mode (Optional)

Can be implemented using CSS variables:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-white: #1f2937;
    --text-dark: #f3f4f6;
    --border-color: #374151;
  }
}
```

---

## Image Optimization

### Sizes
- **Hero**: 1600x800px
- **Cards**: 400x300px
- **Thumbnails**: 200x150px

### Formats
- **.jpg**: Photos
- **.png**: Graphics with transparency
- **.webp**: Modern browsers (with fallback)
- **.svg**: Icons and logos

### Compression
- Use TinyPNG, Squoosh, or ImageOptim
- Aim for <100KB per image
- Use responsive images with srcset

---

## CSS Best Practices

1. **Use variables** for colors, spacing, shadows
2. **Mobile first** - design for small screens first
3. **DRY principle** - reuse styles
4. **Minimal nesting** - keep specificity low
5. **Semantic classes** - use meaningful names
6. **Comment sections** - organize with comments
7. **Performance** - minimize repaints/reflows

---

## Icon Usage

Using Font Awesome v6:

```html
<!-- Regular icons -->
<i class="fas fa-leaf"></i>

<!-- Social -->
<i class="fab fa-facebook-f"></i>

<!-- Solid vs Regular -->
<i class="fas fa-star"></i>   <!-- Filled -->
<i class="far fa-star"></i>   <!-- Outline -->
```

---

## Animation Guidelines

- **Entrance**: 0.3-0.6s (slideUp, fadeIn)
- **Hover**: 0.2-0.3s (scale, color change)
- **Loading**: 0.5-1s (spinner)
- **Transitions**: 0.3s (smooth changes)
- **Avoid**: Too many, too fast, distracting

---

## Print Styles (Optional)

```css
@media print {
  body { background: white; }
  .no-print { display: none; }
  a { text-decoration: underline; }
}
```

---

## Performance Tips

1. **Use CSS variables** - reduces duplication
2. **Minimize media queries** - plan breakpoints
3. **Hardware acceleration** - use transform instead of position
4. **Avoid excessive animations** - use sparingly
5. **Lazy load images** - load on scroll
6. **Optimize fonts** - use font-display: swap

---

## Common Patterns

### Centered Container
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
```

### Flexbox Center
```css
display: flex;
align-items: center;
justify-content: center;
```

### Grid Auto-fit
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 2rem;
```

### Sticky Header
```css
position: sticky;
top: 0;
z-index: 100;
```

---

**Follow these guidelines for consistent, professional design! 🎨**
