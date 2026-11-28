# Portfolio — Jesús Valentino Lozano Palomino

🌐 **Sitio en vivo:** https://valentino202.github.io/

Sitio personal (currículum/portfolio) publicado con **GitHub Pages**.

## Estructura
```
.
├── index.html
├── css/style.css
├── js/script.js
├── images/          # coloca aquí tus imágenes (profile.jpg, project1.jpg, ...)
└── README.md
```

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub llamado `paginaValentino` (o `<usuario>.github.io` para la URL raíz).
2. Sube los archivos:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/valentino202/paginaValentino.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Source → Deploy from a branch → main / (root)**.
4. Tu sitio quedará en: `https://valentino202.github.io/paginaValentino/`

## Personalizar
- Edita `index.html` con tu info real (nombre, bio, proyectos, enlaces).
- Las imágenes están organizadas por proyecto en `images/<juego>/` (invasion51, ama-manchakuychu, war-of-the-depins, reaction-domino). La galería se abre al hacer clic en la imagen del proyecto.
- Actualiza los enlaces de demo/código de cada proyecto.
- Para el formulario de contacto, conecta un servicio como Formspree o EmailJS.

## Licencia
MIT
