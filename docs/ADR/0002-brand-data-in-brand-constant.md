# ADR 0002: Los datos de la marca salen de `BRAND`

- **Estado:** aceptada
- **Fecha:** 2026-12-29
- **Decidió:** leanmarcos

## Contexto

La empresa cambió de nombre: antes era VANTA y ahora es Kwane. El nombre viejo estaba escrito como texto plano en muchas partes de la web (títulos, productos, testimonios, emails y metadatos), mezclado con el nuevo.

## Decisión

Ningún componente ni archivo de configuración escribe el nombre a mano. Se usa `BRAND`, de `lib/site-data.ts`:

- `BRAND.name` ("Kwane") en textos, emails y nombres de productos.
- `BRAND.fullName` ("Kwane Inc.") en el logo, los metadatos y donde va el nombre formal.
- `BRAND.url` y `BRAND.email` para el dominio y el contacto.

## Alternativas descartadas

- **Buscar y reemplazar "VANTA" por "Kwane".** Resuelve este cambio, pero el próximo obligaría a repetirlo todo.

## Consecuencias

- A favor: un cambio de nombre, dominio o email se hace en un solo lugar.
- En contra: los textos con el nombre necesitan plantillas (`${BRAND.name}`) y se leen un poco peor.
- El componente `WhyVanta` y sus archivos `why-vanta.*` conservan el nombre viejo. Es interno y no se ve en la web.
