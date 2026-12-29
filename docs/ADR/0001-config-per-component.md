# ADR 0001: Un archivo de configuración por componente

- **Estado:** aceptada
- **Fecha:** 2026-12-29
- **Decidió:** leanmarcos

## Contexto

Todo el contenido de la web (slides, productos, testimonios, cifras, etc.) estaba en `lib/site-data.ts`. Otros ajustes, como el tamaño del título o el oscurecido de las fotos del hero, estaban dentro de los componentes y del shader.

Eso traía dos problemas:

- `site-data.ts` crece con cada sección nueva y a la larga se vuelve inviable de mantener.
- Para cambiar algo de un componente había que saber en cuál de varios archivos buscarlo.

## Decisión

Cada componente con datos propios tiene al lado un archivo `<componente>.config.ts`. Para cambiar sus textos, colores u opciones se edita solo ese archivo.

Reglas:

1. **Lo que usa un solo componente** va en su `.config.ts`.
2. **Lo que usan varias partes de la web** va en `lib/`: marca y colores en `site-data.ts`, productos en `products.ts` (los usan la portada y `/shop`).
3. **Los slides van en `hero.config.ts`**, no en la configuración de cada carrusel, porque el de escritorio y el de móvil muestran la misma lista.
4. **Si un componente no tiene nada que configurar**, no se le crea el archivo.

## Alternativas descartadas

- **Dejar el contenido en `site-data.ts` y separar solo el comportamiento.** Son menos archivos, pero el contenido es justo lo que más va a crecer.
- **Una configuración por carrusel, con sus propios slides.** Obliga a duplicar la lista y mantener ambas iguales.

## Consecuencias

- A favor: cada cambio se hace en un solo lugar, y agregar una sección no agranda un archivo común.
- En contra: hay más archivos, y ya no se ve todo el contenido de la web de un vistazo.
- Si un dato de un `.config.ts` pasa a usarse en otra parte, hay que moverlo a `lib/`.
- Algunos títulos y párrafos fijos siguen escritos dentro de los componentes.
