# lechu.ninja 🥷

Portfolio personal de Matías "Lechu" Siri — **Sr. Cloud Optimization Specialist SA @ AWS (2018–2024)**.

Sitio estático con estética retro CRT × neon AWS. Cuando alguien entra, sabe que estuvo frente a un Cloud Ninja de AWS.

## 🕹️ Estética

- **CRT power-on:** punto blanco que se expande en línea horizontal al cargar, luego la página se abre con `clip-path`.
- **Scanlines + flicker:** overlay CSS fijo, sin JavaScript.
- **Glitch title:** animación doble capa cyan/orange en `LECHU.NINJA`, se dispara random cada 3–7s.
- **Split-flap counter:** fichas mecánicas animadas (portado de [SplitFlapNinjaBoard](../SplitFlapNinjaBoard)) mostrando 7 años / 5 roles / 7 certs / 2 regiones.
- **Ninja flotando:** imagen con `drop-shadow` neon naranja siguiendo la silueta del PNG + breathing glow.
- **Paleta:** AWS orange `#ff9900` + neon green `#00ff88` + fondo casi negro `#040608`.

## 📄 Contenido

| Sección | Descripción |
|---|---|
| **Hero** | Título glitch, ninja, split-flap stats, CTA |
| **Field Operations** | Timeline de los 5 roles en AWS (2018–2024) |
| **Intel & Publications** | 2 posts del AWS Blog + 6 artículos AWS Builder |
| **Arsenal** | 7 certificaciones AWS, color-coded por tier |
| **Cert Guide** | Guía personal de certificaciones (no oficial) |
| **Field Comms** | LinkedIn, Credly, GitHub, AWS Blog, lechu.dev |

## 🌐 i18n

Toggle ES/EN en el nav. Persiste en `localStorage`. Todos los textos de contenido están en `assets/theme/js/ninja.js` en el objeto `STRINGS`.

## 🛠️ Tecnologías

- HTML5 / CSS3 vanilla (sin frameworks, sin build step)
- JavaScript vanilla (`assets/theme/js/ninja.js`)
- Fuentes: Orbitron, Share Tech Mono, Oswald (Google Fonts)
- Split-flap engine portado de [SplitFlapNinjaBoard](../SplitFlapNinjaBoard)

## 🚀 Despliegue

Sitio estático puro — sin build step, sin dependencias npm.

### Cloudflare Pages
1. Conectar el repo a Cloudflare Pages.
2. Framework preset: `None` · Build command: vacío · Output dir: `/`
3. Save and Deploy.

### AWS Amplify
1. Host web app → conectar rama `main`.
2. Amplify detecta sitio estático automáticamente (`baseDirectory: /`).
3. Save and Deploy.

### GitHub Pages
Settings → Pages → rama `main` → raíz `/`.

## ⚖️ Disclaimer

Las opiniones expresadas aquí son mías y no representan las de AWS ni de ningún empleador. Úsalas bajo tu propio riesgo.

---
© Lechu · SysAdmin4ever · [lechu.dev](https://lechu.dev)
