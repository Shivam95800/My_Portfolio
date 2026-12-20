# Shivam Soni — Data Science & Full-Stack Portfolio (v2)

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-Vercel-3b82f6?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-eight-ashy-89.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shivamsonitech/)
[![GitHub](https://img.shields.io/badge/GitHub-Shivam95800-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Shivam95800)
[![Email](https://img.shields.io/badge/Email-Contact-06b6d4?style=for-the-badge&logo=gmail&logoColor=white)](mailto:shivam301102@gmail.com)

Personal portfolio rebuilt with **Vite + React 19 + Tailwind CSS v4 + Framer Motion + GSAP ScrollTrigger + tsParticles**, featuring a dark-first glassmorphism Bento design system (Electric Blue `#3b82f6` + Cyan `#06b6d4`) with a persistent Light Mode toggle.

---

## Features

- **Animated Preloader & Sticky Glass Navbar** with active-section scrollspy, theme toggle (`localStorage` + `prefers-color-scheme`), and animated mobile drawer.
- **Interactive Hero** with `tsParticles` network mesh, typing-effect roles, magnetic CTA buttons, subtle parallax, and social links.
- **About Bento Grid** with 3D tilt portrait card, bio, education & credentials tiles, and scroll-triggered animated counters.
- **Skills Section** grouped into *Frontend*, *Backend & DB*, *AI & Data Science*, and *Core CS & Tools* with animated proficiency bars and an infinite tech marquee.
- **Single-Source-of-Truth Projects (`src/data/projects.js`)** — all 20 deployed projects with category filters (*All / AI & ML / Full-Stack / Frontend / DSA & Java*), live search, 3D tilt cards, and accessible detail modal.
- **Experience & Education Timeline** animated with GSAP ScrollTrigger + direct certificate PDF buttons.
- **Auto-Sliding Achievements & Credentials Carousel** showcasing all 8 verified PDFs (Edunet × AICTE · IBM SkillsBuild, Oracle OCI AI, WAFI Media, Wipro TalentNext, NPTEL IIT Madras, Infosys Java & HTML, CodSoft).
- **Validated Contact Form** wired for Formspree (update `formspreeEndpoint` in `src/data/profile.js`) with inline validation, loading state, success/error toasts, and copy-to-clipboard buttons.
- **Advanced UX**: Custom cursor (disabled on touch & reduced motion), scroll progress bar, Command Palette (`Ctrl+K`), lightweight **Ask Shivam AI** chat widget reading from the shared data layer, full SEO + Open Graph + JSON-LD + `sitemap.xml` + `robots.txt`.

---

## Project Structure

```text
Portfolio/
├── index.html                  # Vite HTML entry + SEO / Open Graph / JSON-LD
├── vite.config.js              # Vite + React + Tailwind v4 build config
├── vercel.json                 # Vercel deployment config
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/                 # profile.jpg, resume.pdf, certificates/*.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # CSS variables (Dark/Light), glass utilities, marquee
    ├── context/
    │   └── ThemeContext.jsx
    ├── data/                   # Single source of truth
    │   ├── profile.js
    │   ├── projects.js
    │   ├── skills.js
    │   ├── experience.js
    │   └── certificates.js
    └── components/
        ├── Preloader.jsx
        ├── CustomCursor.jsx
        ├── ScrollProgress.jsx
        ├── MagneticButton.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectModal.jsx
        ├── Experience.jsx
        ├── AchievementsCarousel.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── CommandPalette.jsx
        ├── AIChatWidget.jsx
        └── Toast.jsx
```

---

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:5173)
npm run dev

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Configuration Checklist

1. **Formspree Contact Form:** Replace `YOUR_FORM_ID` in `src/data/profile.js` (`formspreeEndpoint`) with your Formspree form ID.
2. **LeetCode URL:** Replace the generic `https://leetcode.com` link in `src/data/profile.js` with your personal profile URL.
3. **Project Screenshots:** Optional PNGs can be added under `public/assets/projects/` and referenced from `src/data/projects.js`.

---

## Deployment

### Vercel (Recommended)
1. Push this repo to GitHub.
2. Vercel auto-detects Vite using `vercel.json` (`npm run build` → `dist/`).

### GitHub Pages
1. In `vite.config.js`, `base: './'` works out of the box (or set `base: '/My_Portfolio/'`).
2. Build with `npm run build` and publish `dist/` via GitHub Actions or `gh-pages`.

---

## Contact

- **Email:** [shivam301102@gmail.com](mailto:shivam301102@gmail.com)
- **LinkedIn:** [linkedin.com/in/shivamsonitech](https://www.linkedin.com/in/shivamsonitech/)
- **GitHub:** [@Shivam95800](https://github.com/Shivam95800)
