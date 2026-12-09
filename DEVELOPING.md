# Desarrollo

Aplicación estática de demostración para Corporativo ARK Evoluciona.

## Requisitos

- Node.js 22 o superior
- pnpm 10

## Comandos

```bash
pnpm install
pnpm dev        # servidor local de Vite
pnpm build      # typecheck + build de producción en dist/
pnpm preview    # sirve dist/ localmente
pnpm typecheck  # solo comprobación de tipos
```

## Arquitectura

- `src/data/site.ts`: única fuente de datos mock (empresa, servicios,
  navegación, textos y medios locales).
- `src/components/`: secciones de la página (cabecera, hero, servicios,
  capacidad, nosotros, filosofía, proyectos, contacto, pie y widgets).
- `src/lib/storage.ts`: persistencia simulada en `localStorage`.
- `src/site.css`: diseño visual original de ARK.
- `src/demo.css`: reset y feedback visual de la demo.

No hay variables de entorno obligatorias, base de datos, SDK de servidor ni
rutas API. Todas las acciones se simulan en el navegador.

## Despliegue en Vercel

El repositorio usa `vercel.json` con `framework: vite` y `outputDirectory:
dist`. Vercel ejecuta `pnpm install --frozen-lockfile` y `pnpm build`, y sirve
los archivos estáticos resultantes.
