# @syrax_cold/syrax

The complete Syrax ecosystem in one install. It depends on the independent UI and Tools packages without duplicating their implementations.

> Release status: `0.1.0` is not yet published to npm.

```bash
npm install @syrax_cold/syrax
```

```tsx
import { Button } from "@syrax_cold/syrax/ui";
import "@syrax_cold/syrax/styles.css";
```

```tsx
import { SeverInfinityList } from "@syrax_cold/syrax/server";
```

The root `@syrax_cold/syrax` entry also exports UI components and is browser-safe. Server tools are available only from `@syrax_cold/syrax/server`. Choose one styling strategy:

- Complete: `@syrax_cold/syrax/styles.css`
- UI only: `@syrax_cold/syrax/ui/styles.css`
- Tools only: `@syrax_cold/syrax/tools/styles.css`

Do not import the combined and selective stylesheets together. React and React DOM are peer dependencies; Next.js is required only when using Next-specific server tools.

Other installation options:

```bash
npm install @syrax_cold/syrax-ui
npm install @syrax_cold/syrax-tools
```

Documentation: <https://rf0-d.github.io/syrax-ui/>  
Repository: <https://github.com/Rf0-D/syrax-ui>

Licensed under the MIT License.

## Español

El ecosistema Syrax completo en una sola instalación. Depende de los paquetes independientes UI y Tools sin duplicar sus implementaciones.

```bash
npm install @syrax_cold/syrax
```

La entrada raíz `@syrax_cold/syrax` también exporta los componentes UI y es segura para el navegador. Las herramientas de servidor solo están disponibles desde `@syrax_cold/syrax/server`. Elige la hoja combinada `@syrax_cold/syrax/styles.css` o una hoja selectiva; no importes ambas estrategias al mismo tiempo.

React y React DOM son dependencias *peer*. Next.js solo es necesario al usar herramientas específicas de Next.js. La versión `0.1.0` todavía no ha sido publicada en npm.
