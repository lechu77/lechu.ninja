# lechu.ninja 🥷

Portfolio personal y guía de certificaciones de **Matías "Lechu" Siri** — Sr. Cloud Optimization Specialist SA @ AWS (2018–2024), actual Lead Cybersecurity Architect @ Siemens.

Sitio estático puro con estética terminal retro CRT × neon AWS, 100% alineado con la arquitectura y sistema de diseño de [lechu.dev](https://lechu.dev).

---

## 🕹️ Estética y Funcionalidades

- **CRT Power-on:** animación de punto blanco a línea horizontal con apertura `clip-path` y filtro de brillo.
- **Scanlines + Flicker:** overlay CSS en capas con animación de parpadeo realista CRT.
- **Glitch Title:** título `LECHU.NINJA` animado en doble capa cyan/pink/green.
- **Split-Flap Counter:** fichas mecánicas 3D animadas mostrando los hitos clave (7 Años / 5 Roles / 7 Certs / 2 Regiones).
- **Sistema de Tema Claro / Oscuro (`◐ LIGHT / ◑ DARK`):** alternador con persistencia en `localStorage` y adaptación de paleta de colores.
- **Control de Tamaño de Letra (`A+ / A-`):** escalado dinámico de fuente `rem`/`em` guardado en `localStorage`.
- **Soporte i18n (`🌐 ES / EN`):** alternador de idioma dinámico que traduce la totalidad de los contenidos del sitio.
- **Acordeones de Sección Terminal (HTML5 `<details open>`):** navegación suave con apertura automática de acordeones.
- **Paleta Neón AWS:**
  - `--aws-orange`: `#ff9900`
  - `--neon-cyan`: `#00e5ff`
  - `--neon-green`: `#00ff88`
  - `--neon-pink`: `#ff2d78`
  - `--bg`: `#050a0e` (modo oscuro) / `#f5f0e8` (modo claro)

---

## 📄 Estructura de Contenido

| Sección | Descripción |
|---|---|
| **Hero** | Insignia Ninja, título glitch, contador split-flap mecánico, barra de controles (idioma, tema, tamaño de fuente) |
| **Field Operations** | Timeline interactiva de los 5 roles en AWS (2018–2024: TAM, Partner SA, Well-Architected Specialist, Cybersecurity AoD Expert, Cloud Optimization Specialist) |
| **Intel & Publications** | 2 artículos del AWS Blog (Review Templates, Consolidated Report) + 6 publicaciones de la comunidad AWS Builder |
| **Arsenal** | 7 certificaciones AWS (Security Specialty, Solutions Architect Pro, DevOps Pro, SA Associate, SysOps Associate, Developer Associate, Well-Architected Proficient) |
| **Cert Guide** | Estrategia de estudio personal, tips extras y tabla de recursos recomendados |
| **Field Comms** | Enlaces directos a LinkedIn, Credly, AWS Blog, AWS Builder, GitHub y `lechu.dev` |

---

## 🛠️ Tecnologías

- **HTML5 / CSS3 / Vanilla JavaScript** (sin frameworks, sin bundlers, 0 dependencias npm).
- **Invalidador de caché (`?v=1.1`)** en referencias CSS y JS para evitar desacoples en CDN/navegadores.
- **Motor Split-Flap 3D (`StatFlap`)** integrado en vanilla JS.
- **Fuentes:** Tipografía web estándar monospace (`Courier New`, Courier, monospace).

---

## 🚀 Despliegue

Sitio estático puro sin paso de compilación.

### Cloudflare Pages
1. Conectar el repositorio a Cloudflare Pages.
2. Preset: `None` · Comando de build: *vacío* · Output directory: `/`
3. Deploy.

### AWS Amplify / GitHub Pages
- **Amplify:** Conectar rama `main` (detección automática de sitio estático con `baseDirectory: /`).
- **GitHub Pages:** Settings → Pages → Rama `main` → Carpeta raíz `/`.

---

## ⚖️ Disclaimer

Las opiniones expresadas aquí son personales y no representan las de AWS, Siemens ni de ningún empleador. Úsalas bajo tu propio riesgo.

---
© Lechu · SysAdmin4ever · [lechu.dev](https://lechu.dev)
