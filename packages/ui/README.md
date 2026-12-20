# @syrax_cold/syrax-ui

Accessible, native-first React components with compiled styles and no runtime dependency on Tailwind CSS.

> Release status: `0.1.0` is not yet published to npm.

```bash
npm install @syrax_cold/syrax-ui
```

```tsx
import { Button } from "@syrax_cold/syrax-ui";
import "@syrax_cold/syrax-ui/styles.css";

export function SaveButton() {
  return <Button className="save-button">Save</Button>;
}
```

Supported in React 18 and 19 browser applications, including Vite and Next.js client components. Import the compiled stylesheet once at the application level. Customize components with `className` and the documented CSS variables; light and dark tokens are included.

Documentation: <https://rf0-d.github.io/syrax-ui/>  
Repository: <https://github.com/Rf0-D/syrax-ui>

Licensed under the MIT License.

## Español

Componentes React accesibles y *native-first*, con estilos compilados y sin dependencia de Tailwind CSS en la aplicación consumidora.

```bash
npm install @syrax_cold/syrax-ui
```

Importa `@syrax_cold/syrax-ui/styles.css` una sola vez en el nivel de aplicación. Personaliza los componentes con `className` y las variables CSS documentadas; se incluyen tokens para temas claro y oscuro.

La versión `0.1.0` todavía no ha sido publicada en npm.
