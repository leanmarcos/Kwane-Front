# Pendientes

Estados: `[ ]` por hacer, `[/]` en progreso, `[x]` terminado. Prioridad: Alto, Medio o Bajo.

## Hero

- [ ] (Medio) **El contador no se reinicia al cambiar de carrusel**, leanmarcos, anotado el 2026-12-29
  - **Qué pasa:** al cruzar los 900px de ancho (achicar la ventana o girar una tablet) se carga el otro carrusel, que empieza en el slide 1, pero el contador conserva el número anterior (por ejemplo, "08 / 08"). Se corrige al cambiar de slide.
  - **Cómo verlo:** en escritorio, ir al último slide y achicar la ventana a menos de 900px.
  - **Causa:** `index` vive en `HeroCarousel` y no se entera del reinicio.
  - **Arreglo propuesto:** volver `index` a 0 cuando cambia `mode`, en `components/hero/hero-carousel.tsx`.
  - **Sin probar:** de móvil a escritorio debería pasar lo mismo, y el botón "Discover our projects" aparecería sobre el primer slide.

- [ ] (Bajo) **Color del párrafo del último slide**, leanmarcos, anotado el 2026-12-29
  - **Qué pasa:** hoy nada, porque `copy` está vacío. Si se completa en `hero.config.ts`, en escritorio apenas se va a leer: es texto oscuro sobre fondo oscuro.
  - **Arreglo propuesto:** cambiar `text-ink/80` por `text-paper/80` en `components/hero/hero-carousel.tsx`.

## Marca

- [x] (Alto) **Actualizar el email viejo**, leanmarcos, terminado el 2026-12-29
- [ ] (Bajo) **Poner el dominio propio cuando exista**, leanmarcos, anotado el 2026-12-29
  - **Qué pasa:** todavía no hay dominio. `BRAND.url` usa la dirección de GitHub Pages, que sirve para armar el enlace de la imagen al compartir la web.
  - **Arreglo propuesto:** cambiar `BRAND.url` en `lib/site-data.ts`.

## Deploy

- [ ] (Alto) **`npm run deploy` no puede publicar en GitHub Pages**, leanmarcos, anotado el 2026-12-29
  - **Qué pasa:** el script publica la carpeta `build`, pero `next build` no la genera. Detectado al leer la configuración; no se ejecutó el deploy.
  - **Arreglo propuesto:**
    1. Poner `output: 'export'` en `next.config.mjs`. Genera la carpeta `out`.
    2. Cambiar el script a `gh-pages -d out --nojekyll`, porque GitHub Pages puede ignorar carpetas que empiezan con `_`, como `_next`.
    3. Configurar `basePath: '/Kwane-Front'`, porque la web se publica en una subcarpeta. Las rutas de imágenes (`/images/...`) no lo toman solas: hay que agregarles el prefijo.
    4. Quitar `headers()` de `next.config.mjs`: no funciona con la exportación estática.
