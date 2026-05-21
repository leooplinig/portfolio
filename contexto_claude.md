# Contexto: Migración Portfolio High on Helium

Este documento resume el progreso actual, la arquitectura del código y la configuración de GitHub Pages para que Claude Code pueda continuar el trabajo.

## 1. Arquitectura "Cinematic V2" (Páginas de Proyecto)
Se rediseñó la estructura de las páginas de los proyectos (ej. `magnates-be-ka.html`, `micro-docta-cypher-vol-2.html`) para tener un look premium, continuo (seamless) y centrado en la tipografía audaz.

**Archivos clave:**
*   `css/project-v2.css`: Contiene la clase `.proj-body.seamless` que elimina todos los márgenes y gaps negros entre los medios. Todo está topeado a un `max-width: 1400px` en escritorio, pero es 100% full-width en móviles.
*   `js/project-v2.js`: Usa `IntersectionObserver` para animar (fade-in y translate) los elementos a medida que se hace scroll (`.title-clip`, `.seamless-block`, `.production-stacked`, `.credits-hero`).
*   **Componentes:**
    *   `.credits-hero`: Bloques grandes de créditos con tipografía gigante y foto adyacente (alternando izquierda/derecha con `.reversed`).
    *   `.title-clip`: GIF/MP4 de título a pantalla completa con botones de Instagram overlayados.
    *   `.embed-row`: Contenedores para iframes de YouTube (Teasers) y Spotify.

## 2. Rediseño de la Portada (Inspiración Object & Animal)
Recientemente recreamos una portada experimental inspirada en [objectanimal.com](https://objectanimal.com/). Es probable que se haya pisado el archivo `index.html` anterior con esta nueva versión, mientras que el trabajo paralelo en la terminal estaba en `index-v2.html`.

**Archivos clave de esta nueva portada experimental:**
*   `index.html`: Hero de video full-bleed, sin navbar tradicional. Grilla asimétrica (staggered).
*   `css/homepage.css`: Estilos dark minimalist, menú flotante (nav badge) tipo píldora, y animaciones de la grilla.
*   `js/homepage.js`: Lógica del menú desplegable y un efecto de **Text Reveal** vinculado al scroll (el texto se ilumina palabra por palabra).

> **Aviso importante para Claude Code:**
> Si la portada actual (`index.html`) no es la que el usuario quiere usar y prefiere volver a la versión anterior trabajada en la terminal, se debe revisar/renombrar `index-v2.html` para que vuelva a ser el index principal.

## 3. Optimización de Medios (Media Pipeline)
Se dejaron de usar archivos `.gif` pesados. Se convirtió todo a `.mp4` usando `ffmpeg` (H.264, CRF 18).
*   **Archivos crudos pesados:** Están en la carpeta raíz `media/` (pesa ~17GB).
*   **Archivos web optimizados:** Están en `assets/projects/` y `assets/shared/` (pesan ~570MB total).

## 4. Configuración Git & GitHub Pages
Se configuró el repositorio para subir a la web gratuitamente evadiendo el límite de tamaño de GitHub.

*   **`.gitignore`**: Está configurado para ignorar la carpeta pesada `media/` y la carpeta temporal `reference/`. Esto permite que el repositorio pese solo ~580MB, bien por debajo del límite de GitHub.
*   **Estado Git**: Ya inicializado, trackeado a la rama `main` y pusheado al remote origin en `https://github.com/leooplinig/portfolio.git`.
*   **Flujo de trabajo para subir cambios:**
    Cualquier cambio que se haga a partir de ahora, solo requiere:
    ```bash
    git add .
    git commit -m "Descripción del cambio"
    git push
    ```
    (Y en un par de minutos se actualiza automáticamente en la web).
