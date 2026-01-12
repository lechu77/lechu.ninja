# lechu.ninja - AWS Certification Guide 🥷

Este repositorio contiene el código fuente de [lechu.ninja](https://lechu.ninja), una guía personal y no oficial para certificaciones de AWS, diseñada con una estética retro de los años 80 y 90.

## 🕹️ Estética Retro
El sitio utiliza un diseño "sobro pero vibrante" inspirado en la informática clásica y la cultura vaporwave/synthwave:
- **Efecto CRT:** Superposición de líneas de escaneo para esa sensación de monitor antiguo.
- **Luces Neón:** Colores naranja y rojo vibrantes sobre fondos oscuros.
- **Tipografía:** Combinación de fuentes modernas (Inter) con toques retro-futuristas (Orbitron) y monoespaciadas (Roboto Mono).

## 🚀 Contenido
- **Consejos:** Pasos clave para afrontar los exámenes de AWS (Practicar, Reforzar, Descartar, Repetir).
- **Recursos:** Una lista seleccionada de plataformas de entrenamiento y exámenes de práctica.
- **Tips ESL:** Información sobre cómo obtener tiempo extra en los exámenes.

## 🛠️ Tecnologías
- HTML5 / CSS3 (Vanilla CSS con Custom Properties)
- JavaScript para scroll suave y efectos básicos.
- Basado originalmente en componentes de Mobirise, pero pesadamente modificado para el estilo retro personalizado.

## 🚀 Despliegue (Deployment)

Este es un sitio estático basado en HTML puro, lo que facilita su despliegue en diversas plataformas.

### ☁️ Cloudflare Pages
1. Conecta tu repositorio de GitHub a Cloudflare.
2. Selecciona el repositorio `lechu.ninja`.
3. Configuración de Build:
   - **Framework preset:** `None`
   - **Build command:** (dejar vacío)
   - **Build output directory:** `/` (o la raíz del proyecto)
4. Haz clic en **Save and Deploy**.

### 🟠 AWS Amplify (Hosting)
1. En la consola de AWS Amplify, selecciona **Host web app**.
2. Conecta tu rama `main` de GitHub.
3. En la configuración del build:
   - Amplify detectará automáticamente que es un sitio estático.
   - Asegúrate de que el `baseDirectory` sea `/`.
4. **Save and Deploy**. AWS Amplify se encargará de crear el CloudFront y S3 necesarios de forma transparente.

### 🐙 GitHub Pages
Solo tienes que ir a la configuración del repositorio (**Settings > Pages**) y seleccionar la rama `main` para el despliegue automático.

## ⚖️ Disclaimer
Las opiniones expresadas aquí son mías y no representan las de AWS o mis empleadores. Úsalas bajo tu propio riesgo.

---
© Copyright Lechu - SysAdmin4ever
