# Project Context: lechu.ninja

Single-page static site for Cloudflare Pages / AWS Amplify / GitHub Pages. No framework, no build step — pure `index.html` + `assets/theme/css/ninja-style.css` + `assets/theme/js/ninja.js`.

## Purpose

Highlight Matías "Lechu" Siri's Cloud Ninja tenure at Amazon Web Services (2018–2024), AWS certification guide, blog posts, and contact links. Deployed as a standalone site at `lechu.ninja`. Complementary to [lechu.dev](https://lechu.dev).

## Repository

Root directory serves this site directly.

## Design System

**Aesthetic:** Retro terminal / neon CRT AWS. Shared aesthetic system with `lechu.dev`.

**Color palette:**
| Token | Value | Use |
|---|---|---|
| `--aws-orange` | `#ff9900` | AWS brand, stats counter, timeline borders |
| `--neon-cyan` | `#00e5ff` | Primary title glitch, links, skill tags |
| `--neon-green` | `#00ff88` | Section titles, theme toggle, cert badges |
| `--neon-pink` | `#ff2d78` | Card hover glows, tips extra |
| `--bg` | `#050a0e` | Dark background (light mode: `#f5f0e8`) |

**Effects:**
- CSS scanlines & CRT flicker overlay (pointer-events: none)
- CRT power-on reveal animation with `clip-path`
- Dual-layer neon glitch on hero `<h1>` (`LECHU.NINJA`)
- Split-flap 3D mechanical counter engine (`StatFlap` class)

## Features

- **i18n:** Bilingual support (`ES` / `EN`) with persistent `localStorage` setting.
- **Theme:** Dark mode default with light mode override (`[data-theme="light"]`) and `localStorage` persistence.
- **Font Size Controls:** Escalado dinámico de fuente (`A+ / A-`, 12px–20px) guardado en `localStorage`.
- **Cache-Busting:** Version parameters `?v=1.1` appended to stylesheet and script links.

## Key Files

| File | Role |
|---|---|
| `index.html` | All markup + structure + section accordions |
| `assets/theme/css/ninja-style.css` | All styles, CRT effects, themes, responsive layout, split-flap 3D |
| `assets/theme/js/ninja.js` | i18n logic, theme switcher, font size scaling, split-flap engine, nav sync |
| `README.md` | General overview, features & deployment instructions |
| `CONTEXT.md` | Architecture, design system & technical context |
| `MEMORY.md` | Session changelog & design alignment notes |
