import { LegacyCodeBlock } from "../components/documentation";
import { useLanguage } from "../i18n";

const copy = {
  en: {
    breadcrumb: "Getting Started / Installation",
    title: "Installation",
    lead: "Choose the package that matches your application. The packages are prepared for version 0.1.0 but are not yet published to npm.",
    status: "The commands below describe the intended public installation flow. For pre-release validation, use the repository-generated tarballs.",
    choose: "When to choose it",
    install: "Install",
    imports: "Imports and styles",
    framework: "Framework requirements",
    complete: {
      title: "Complete Syrax",
      choose: "Choose this for UI components and server tools in one dependency.",
      framework: "React 18 or 19. Next.js is needed only when importing the server entry point.",
    },
    ui: {
      title: "Syrax UI",
      choose: "Choose this for browser-facing React components without server tools.",
      framework: "React 18 or 19. Works with Vite and Next.js. Consumer projects do not need Tailwind CSS.",
    },
    tools: {
      title: "Syrax Tools",
      choose: "Choose this for request management, pagination adapters, and SeverInfinityList.",
      framework: "Use the server entry only in server-compatible modules. SeverInfinityList requires Next.js App Router.",
    },
    stylesTitle: "Choose one stylesheet strategy",
    stylesBody: "With the complete package, import the combined stylesheet or the selective stylesheets—not both. Non-visual server utilities do not require CSS.",
  },
  es: {
    breadcrumb: "Primeros pasos / Instalación",
    title: "Instalación",
    lead: "Elige el paquete que corresponda a tu aplicación. Los paquetes están preparados para la versión 0.1.0, pero todavía no se han publicado en npm.",
    status: "Los comandos siguientes describen el flujo de instalación público previsto. Para validar antes del lanzamiento, usa los tarballs generados por el repositorio.",
    choose: "Cuándo elegirlo",
    install: "Instalación",
    imports: "Imports y estilos",
    framework: "Requisitos del framework",
    complete: {
      title: "Syrax completo",
      choose: "Elígelo para usar componentes UI y herramientas de servidor con una sola dependencia.",
      framework: "React 18 o 19. Next.js solo es necesario al importar la entrada de servidor.",
    },
    ui: {
      title: "Syrax UI",
      choose: "Elígelo para componentes React de navegador sin herramientas de servidor.",
      framework: "React 18 o 19. Funciona con Vite y Next.js. El proyecto consumidor no necesita Tailwind CSS.",
    },
    tools: {
      title: "Syrax Tools",
      choose: "Elígelo para gestión de solicitudes, adaptadores de paginación y SeverInfinityList.",
      framework: "Usa la entrada de servidor solo en módulos compatibles con servidor. SeverInfinityList requiere Next.js App Router.",
    },
    stylesTitle: "Elige una estrategia de estilos",
    stylesBody: "Con el paquete completo, importa la hoja combinada o las hojas selectivas, no ambas. Las utilidades de servidor no visuales no requieren CSS.",
  },
} as const;

const options = [
  {
    key: "complete",
    command: "npm install @syrax_cold/syrax",
    example: `import { Button } from "@syrax_cold/syrax/ui";
import { SeverInfinityList } from "@syrax_cold/syrax/server";
import "@syrax_cold/syrax/styles.css";`,
  },
  {
    key: "ui",
    command: "npm install @syrax_cold/syrax-ui",
    example: `import { Button } from "@syrax_cold/syrax-ui";
import "@syrax_cold/syrax-ui/styles.css";`,
  },
  {
    key: "tools",
    command: "npm install @syrax_cold/syrax-tools",
    example: `import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";
import "@syrax_cold/syrax-tools/styles.css";`,
  },
] as const;

export default function InstallationPage() {
  const { language } = useLanguage();
  const text = copy[language];

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">{text.breadcrumb}</span>
        <h1>{text.title}</h1>
        <p>{text.lead}</p>
      </header>

      <section className="preview-section">
        <p className="description">{text.status}</p>
      </section>

      {options.map((option) => {
        const optionCopy = text[option.key];

        return (
          <section className="preview-section" key={option.key}>
            <h2>{optionCopy.title}</h2>
            <h3>{text.choose}</h3>
            <p className="description">{optionCopy.choose}</p>
            <h3>{text.install}</h3>
            <LegacyCodeBlock code={option.command} language="bash" />
            <h3>{text.imports}</h3>
            <LegacyCodeBlock code={option.example} language="tsx" />
            <h3>{text.framework}</h3>
            <p className="description">{optionCopy.framework}</p>
          </section>
        );
      })}

      <section className="preview-section">
        <h2>{text.stylesTitle}</h2>
        <p className="description">{text.stylesBody}</p>
        <LegacyCodeBlock
          code={`// Combined
import "@syrax_cold/syrax/styles.css";

// Or selective
import "@syrax_cold/syrax/ui/styles.css";
import "@syrax_cold/syrax/tools/styles.css";`}
          language="tsx"
        />
      </section>
    </article>
  );
}
