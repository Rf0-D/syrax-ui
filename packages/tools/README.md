# @syrax_cold/syrax-tools

Server-oriented application utilities for supported Next.js App Router projects. The package currently exposes request management, `SeverInfinityList`, and pagination adapters through its server-only entry point.

> Release status: `0.1.0` is not yet published to npm. The spelling `SeverInfinityList` is the current public API and is preserved intentionally.

```bash
npm install @syrax_cold/syrax-tools
```

```tsx
import {
  SeverInfinityList,
  djangoPaginationAdapter,
} from "@syrax_cold/syrax-tools/server";
import "@syrax_cold/syrax-tools/styles.css";
```

Use `@syrax_cold/syrax-tools/server` only from server-compatible modules. Visual list utilities need the stylesheet; non-visual request utilities do not. Consumers using only the framework-independent request manager can import it from `@syrax_cold/syrax-tools/server/request`, which is why Next.js remains an optional peer. `SeverInfinityList` requires the main server entry and a compatible Next.js App Router environment.

Documentation: <https://rf0-d.github.io/syrax-ui/>  
Repository: <https://github.com/Rf0-D/syrax-ui>

Licensed under the MIT License.

## Español

Utilidades de aplicación orientadas al servidor para proyectos compatibles con Next.js App Router. El paquete expone gestión de solicitudes, `SeverInfinityList` y adaptadores de paginación mediante una entrada exclusiva de servidor.

```bash
npm install @syrax_cold/syrax-tools
```

Usa `@syrax_cold/syrax-tools/server` solo desde módulos compatibles con servidor. Las utilidades visuales de listas requieren la hoja de estilos; las utilidades no visuales no la necesitan. Si solo necesitas el gestor de solicitudes independiente del framework, impórtalo desde `@syrax_cold/syrax-tools/server/request`. La versión `0.1.0` todavía no ha sido publicada en npm.
