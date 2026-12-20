# Syrax

Syrax is a native-first React ecosystem with accessible UI components and Next.js server tools. The monorepo produces three independently installable packages.

> Release status: prepared for `0.1.0`, but not yet published to npm. The commands below describe the intended public installation flow.

| Choose | Install | Main imports |
| --- | --- | --- |
| Complete ecosystem | `npm install @syrax_cold/syrax` | `@syrax_cold/syrax/ui`, `@syrax_cold/syrax/server` |
| UI only | `npm install @syrax_cold/syrax-ui` | `@syrax_cold/syrax-ui` |
| Server tools only | `npm install @syrax_cold/syrax-tools` | `@syrax_cold/syrax-tools/server` |

```tsx
import { Button } from "@syrax_cold/syrax/ui";
import "@syrax_cold/syrax/styles.css";
```

Documentation: <https://rf0-d.github.io/syrax-ui/>
Repository: <https://github.com/Rf0-D/syrax-ui>

## Development

```bash
npm ci --include=dev
npm run release:check
npm run pack:packages
npm run test:consumers
```

The root package is private. Only the three packages under `packages/` are distributable. Publication is manual and is intentionally separate from validation.

## Español

Syrax es un ecosistema React *native-first* con componentes UI accesibles y herramientas de servidor para Next.js. El monorepo genera tres paquetes instalables de forma independiente.

> Estado: la versión `0.1.0` está en preparación y todavía no ha sido publicada en npm.

| Opción | Instalación | Imports principales |
| --- | --- | --- |
| Ecosistema completo | `npm install @syrax_cold/syrax` | `@syrax_cold/syrax/ui`, `@syrax_cold/syrax/server` |
| Solo UI | `npm install @syrax_cold/syrax-ui` | `@syrax_cold/syrax-ui` |
| Solo herramientas | `npm install @syrax_cold/syrax-tools` | `@syrax_cold/syrax-tools/server` |

La publicación es manual y está separada de la validación local y de CI.
