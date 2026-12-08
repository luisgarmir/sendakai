# Senda Kai

Landing en Vite + React + TypeScript + React Router.

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción, genera dist/
npm run preview  # revisar el build
```

## Estructura

```
brand/            Logos originales y PDF (solo local, no se sube a git)
public/           Favicon e imagen para compartir
src/
  app/            Rutas
  layouts/        Header + contenido + footer
  pages/          Una por ruta
  features/home/  Secciones de la portada
  components/     brand, layout, ui (reutilizables)
  content/        Textos y datos de contacto
  styles/         Variables de diseño y estilos base
  lib/            Hooks
```

## Idiomas

Español e inglés. Se elige por `?lang=en|es` en la URL, luego por la elección
guardada del selector y luego por el idioma del navegador. Por defecto, español.

## Cambios comunes

- Teléfono y correo: `src/content/site.ts`
- Textos: `src/content/es.ts` y `src/content/en.ts` (cambia ambos)
- Colores y tipografías: `src/styles/tokens.css`
- Página nueva: créala en `src/pages/` y agrégala en `src/app/router.tsx`

## Publicación

Cada `git push` a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`).
El build copia `index.html` a `404.html` para que las rutas de la SPA abran directo.
Dominio: sendakai.com.mx (DNS en Hostinger).
