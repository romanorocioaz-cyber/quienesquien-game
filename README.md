# UI Quest

MVP de un juego educativo para aprender a reconocer componentes de interfaz.

## Requisitos

- Node.js 20.19 o superior (o Node.js 22.12 o superior).
- npm.

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Imágenes del MVP

Las ilustraciones de `src/assets/components/` son placeholders SVG locales.
Cada archivo representa la estructura visual básica de un componente y evita
mostrar su nombre para no revelar la respuesta.

Para reemplazar una ilustración, conserva el nombre del archivo y su propósito,
o actualiza el `import` correspondiente en `src/data/questions.ts`. La nueva
imagen debe mantener un contraste legible y no incluir texto que entregue la
solución. También debe revisarse el campo `imageAlt` de la pregunta.
