# Mealify — Restaurant Landing Page

A responsive restaurant landing page built with HTML, CSS, and Bootstrap 5 — featuring a fully functional dark mode toggle with theme persistence.

---

## Project Structure

```
mealify/
├── index.html
├── css/
│   ├── bootstrap.min.css
│   ├── style.css          # Custom styles & CSS variables
│   └── media.css          # Responsive breakpoints
├── js/
│   └── bootstrap.min.js
└── images/
    ├── imgi_1_hero-img.png
    ├── imgi_2_chefs-1.jpg
    ├── imgi_3_chefs-2.jpg
    ├── imgi_4_chefs-3.jpg
    ├── imgi_12_favicon.png
    ├── imgi_13_textured-metal-background.jpg
    ├── team-shape-light.svg
    ├── team-shape-dark.svg
    └── gallery/ (slice_pizza, burger, pizza, omlet, steak, fried, kofta)
```

---

## Sections

| Section | Description |
|---|---|
| **Navbar** | Sticky navbar with smooth underline hover, dark mode toggle, mobile hamburger |
| **Home** | Hero section with animated food image and CTA buttons |
| **Chefs** | 3 chef cards with slide-in social media panel on hover |
| **Gallery** | 7-image masonry gallery with hover overlay and food descriptions |
| **Contact** | Google Maps embed, contact info cards, and contact form |
| **Footer** | Social links, newsletter subscription, quick links, contact info |

---

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox)
- Bootstrap 5.3 — layout, components, dark mode
- Google Fonts — Amatic SC (headings), Open Sans (body)
- Font Awesome 6.5 — icons
- Animate.css 4.1 — hero image animation

---

## Dark Mode

Dark mode is implemented using Bootstrap 5.3's native `data-bs-theme` attribute combined with CSS custom properties.

```

**Theme-aware CSS variables:**
```css
:root {
    --main-color: #ce1212;
    --main-bg-color: #fff;
    --color-default: #212529;
    --color-secondary: #37373f;
    --color-tertiary: #7f7f90;
    --color-light-grey: #eee;
    --bg-card: #fff;
    --transition-base: all 0.3s ease;
}

[data-bs-theme="dark"] {
    --main-color: #C17E1F;
    --main-bg-color: #202020;
    --color-default: #fff;
    --color-secondary: #fff;
    --color-tertiary: #9f9f9f;
    --color-light-grey: #252525;
    --bg-card: #161616;
}
```

---

## Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `< 992px` | Single column, hamburger menu, home height auto |
| `≥ 992px` | Multi-column layout, full navbar, home 100vh |
| `≥ 768px` | Gallery height 1400px |
| `≥ 1200px` | Gallery height 1150px |

---

## How to Run

No build tools needed.

```bash
# Clone the repo
git clone https://github.com/your-username/mealify.git
cd mealify

# Open in browser
open index.html
```

Or use the **VS Code Live Server** extension — right-click `index.html` → Open with Live Server.

---

## Author

Mealify Restaurant Landing Page — 2025
