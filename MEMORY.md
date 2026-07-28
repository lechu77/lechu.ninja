# Memory — lechu.ninja

Session notes and change log for AI-assisted development.

---

## 2026-07-27 — Design alignment with lechu.dev & refactoring

**Session goal:** Align `lechu.ninja` 100% with the aesthetic system, architecture, and feature set of `lechu.dev`. Fix HTML structural bugs, broken section links, cache issues, and restore the split-flap 3D counter.

**Decisions made:**
- Full adoption of `lechu.dev`'s container layout (`.container`, max-width 960px) and clean monospace typography.
- Standardized section accordions using `<details open>` with `<summary class="section-title"><span class="prompt">&gt;</span> TITLE</summary>`.
- Restored `StatFlap` 3D mechanical counter engine for career stats (7 Años / 5 Roles / 7 Certs / 2 Regiones).
- Integrated `lechu.dev` features: theme toggle (`◐ LIGHT / ◑ DARK`), font size controls (`A+ / A-`), and bilingual i18n (`ES / EN`).
- Added cache-busting version query strings (`?v=1.1`) to CSS/JS links in `index.html` to eliminate CDN/browser cache mismatches.
- Added backward-compatible class aliases in `ninja-style.css` for resilient rendering.

**Files updated:**
- `index.html` — refactored markup, fixed `#comms` section tag, added `<details open>`, cache-busting params.
- `assets/theme/css/ninja-style.css` — rewrote stylesheet based on `lechu.dev/style.css`, added split-flap 3D keyframes & class aliases.
- `assets/theme/js/ninja.js` — rewrote script to combine i18n, theme switcher, font size scaling, nav accordion sync, and `StatFlap` engine.
- `README.md` — updated project description, features, tech stack, and deployment instructions.
- `CONTEXT.md` — created project context, design tokens, and key files table.
- `MEMORY.md` — created session changelog.
