# Anexos · Safa Awtu Yachakunapaq

Repositorio digital de anexos del proyecto **Safa Awtu Yachakunapaq**. Aplicación estática
construida con **Bootstrap 5**, **Vue 3**, **Pinia 3** y **Vite**, preparada para publicarse en
GitHub Pages.

> **Aviso sobre los documentos.** Los PDF incluidos en `public/anexos` son **marcadores de
> posición de demostración** generados con `npm run pdfs`. No son anexos oficiales ni contienen
> información real del proyecto. Antes de publicar, sustituya esos archivos por los documentos
> definitivos y actualice `public/anexos/catalog.json`.

## Funcionalidades

- Inicio con presentación del proyecto, estadísticas y accesos rápidos.
- Catálogo **automático** de los PDF presentes en `public/anexos`.
- Búsqueda por título, descripción, etiquetas, categoría y año, sin distinguir tildes ni
  mayúsculas.
- Filtros por categoría y año, y ordenamiento por relevancia, título o año.
- Visor de PDF integrado, descarga directa y enlace para compartir cada documento.
- Favoritos e historial de búsquedas y documentos vistos, persistidos en `localStorage`.
- Modo claro y oscuro con preferencia guardada.
- Asistente flotante de búsqueda local por palabras clave (sin IA generativa ni servicios
  externos).
- Diseño responsivo de temática tecnológica y automotriz: azul oscuro, negro, blanco y cian,
  siluetas de automóviles, circuitos animados y transiciones suaves.

## Arquitectura

```
.
├── .github/workflows/deploy.yml   # Pruebas, compilación y publicación en GitHub Pages
├── docs/                          # Evidencias de revisión
├── public/
│   ├── anexos/                    # PDF + catalog.json (metadatos)
│   └── favicon.svg
├── scripts/
│   ├── generate-placeholder-pdfs.mjs
│   └── generate-icons-css.mjs
├── src/
│   ├── assets/fonts/              # Fuentes de Bootstrap Icons
│   ├── components/                # Componentes Vue reutilizables
│   ├── composables/               # Acciones compartidas sobre anexos
│   ├── stores/                    # Pinia: catálogo, favoritos, historial, chat, interfaz
│   ├── styles/                    # CSS de iconos generado
│   ├── utils/                     # Búsqueda, almacenamiento, enlaces, chat
│   ├── App.vue
│   ├── main.js
│   └── styles.css
└── tests/                         # Pruebas unitarias y de componentes (Vitest)
```

### Flujo de datos

1. `vite.config.js` incorpora el plugin `safa-awtu-anexos`, que lee `public/anexos/catalog.json`,
   escanea los archivos `.pdf` y expone un módulo virtual `virtual:anexos-manifest`.
2. `src/stores/catalog.js` carga ese manifiesto y calcula categorías, años y resultados filtrados.
3. Los componentes consumen el store; `favorites`, `history` y `ui` persisten sus datos en
   `localStorage` mediante `src/utils/storage.js`.
4. El asistente (`src/utils/chatEngine.js`) reutiliza el mismo motor de búsqueda local.

### Añadir un anexo

1. Copie el PDF en `public/anexos/`.
2. Añada una entrada en `public/anexos/catalog.json` con `id`, `file`, `titulo`, `categoria`,
   `anio`, `descripcion`, `etiquetas` y `autor`.
3. Si el PDF no tiene metadatos, el catálogo lo incluye igualmente con un título derivado del
   nombre del archivo.

## Comandos

```bash
npm install     # Instala dependencias
npm run dev     # Servidor de desarrollo
npm test        # Pruebas con Vitest
npm run build   # Compilación de producción en dist/
npm run preview # Vista previa del build
npm run pdfs    # Regenera los PDF de demostración
npm run icons   # Regenera src/styles/icons.css
```

## Publicación en GitHub Pages

El workflow `.github/workflows/deploy.yml` se ejecuta en cada push a `main` o de forma manual:

1. Instala dependencias con `npm ci`.
2. Ejecuta `npm test`.
3. Compila con `npm run build`.
4. Publica `dist/` mediante `actions/deploy-pages`.

Requisitos en el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Vite usa `base: './'`, por lo que los recursos funcionan tanto en la raíz como en una subruta de
proyecto (`https://usuario.github.io/repositorio/`).

La publicación no se ejecuta automáticamente desde este entorno: requiere autorización y un push
al repositorio remoto.

## Pruebas

- `tests/search.spec.js`: normalización, puntuación, filtros y ordenamiento.
- `tests/chatEngine.spec.js`: respuestas del asistente local.
- `tests/stores.spec.js`: catálogo automático, favoritos, historial, chat, tema y visor.
- `tests/AnexoCard.spec.js`: render, favoritos y apertura del visor.

## Accesibilidad y rendimiento

- Navegación por teclado, `aria-label`, `aria-live` y enlace para saltar al contenido.
- Soporte de `prefers-reduced-motion` y de `prefers-color-scheme`.
- Iconos reducidos a los 42 utilizados y fuentes servidas localmente.
- Sin APIs externas, sin bases de datos y sin claves.

## Licencia

Proyecto educativo. Bootstrap, Bootstrap Icons, Vue, Pinia y Vite conservan sus respectivas
licencias.
