# Centro de recursos MF0950_2

Aplicación estática en Astro para centralizar vídeos, manuales y orientaciones de apoyo del módulo **MF0950_2 — Creación de páginas web con el lenguaje de marcas**.

## Desarrollo

```bash
npm install
npm run dev
```

Para validar y generar la versión de producción:

```bash
npm run check
npm run build
```

## Contenidos

Los datos están separados de la interfaz en `src/data/module.ts`. Cada unidad tiene un array de `resources` y cada ficha usa un identificador estable (`id`), que se convierte en su ancla.

### Añadir una actividad

Dentro de la unidad correspondiente, añade un objeto a `resources`:

```ts
{ id: 'actividad-13', activities: [13], title: 'Título', description: 'Objetivo breve' }
```

### Añadir un vídeo o manual

En la ficha, incorpora `videos` o `manuals`:

```ts
videos: [{ title: 'Vídeo: título', url: 'https://youtu.be/ID' }],
manuals: [{ title: 'Manual: título', url: 'https://ejemplo.com/' }]
```

La interfaz actual enlaza los vídeos para no cargar reproductores innecesarios. El tipo `VideoResource` admite `mode: 'embed'` para que pueda activarse una modalidad incrustada en una evolución posterior, conservando los datos.

### Enlace directo a una actividad

Usa la URL de la unidad seguida de `#` y el identificador del bloque. Por ejemplo: `/uf1302/ud1/#actividad-9`.

## Despliegue en Vercel

Sube el repositorio a GitHub e impórtalo en Vercel. Vercel detectará Astro automáticamente; usa `npm run build` como comando de compilación y `dist` como directorio de salida.
"# IndiceVideoTeleformacion" 
