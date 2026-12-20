import { useLanguage } from "../i18n";

const copy = {
  en: {
    breadcrumb: "Getting Started / Introduction",
    title: "Introduction",
    lead: "Syrax is a native-first React ecosystem with independent UI and server-tool packages, plus one convenient complete installation.",
    architecture: "Distribution architecture",
    package: "Package",
    choose: "Choose it for",
    complete: "The complete ecosystem. Its browser-safe root and UI entries never re-export server-only modules.",
    ui: "Accessible React components, compiled design tokens, and consumer-ready CSS without Tailwind at runtime.",
    tools: "Server request infrastructure, pagination adapters, and SeverInfinityList for supported Next.js applications.",
    boundaries: "Explicit boundaries",
    boundariesBody: "UI and Tools remain independently installable. The complete package depends on both without copying their implementations. Server code is available only from explicit /server entry points.",
    principles: "Core principles",
    principlesBody: "Native browser behavior, accessibility, type safety, minimal dependencies, predictable APIs, and composition over unnecessary abstractions.",
    status: "Release status",
    statusBody: "Version 0.1.0 is being validated for the first public release. The packages are not yet available from npm and public APIs may still change before publication.",
  },
  es: {
    breadcrumb: "Primeros pasos / Introducción",
    title: "Introducción",
    lead: "Syrax es un ecosistema React native-first con paquetes independientes de UI y herramientas de servidor, además de una instalación completa y conveniente.",
    architecture: "Arquitectura de distribución",
    package: "Paquete",
    choose: "Úsalo para",
    complete: "El ecosistema completo. Sus entradas raíz y UI son seguras para el navegador y nunca reexportan módulos exclusivos de servidor.",
    ui: "Componentes React accesibles, tokens de diseño compilados y CSS listo para consumir sin Tailwind en tiempo de ejecución.",
    tools: "Infraestructura de solicitudes de servidor, adaptadores de paginación y SeverInfinityList para aplicaciones Next.js compatibles.",
    boundaries: "Límites explícitos",
    boundariesBody: "UI y Tools siguen siendo instalables de forma independiente. El paquete completo depende de ambos sin copiar sus implementaciones. El código de servidor solo está disponible desde entradas /server explícitas.",
    principles: "Principios centrales",
    principlesBody: "Comportamiento nativo del navegador, accesibilidad, seguridad de tipos, dependencias mínimas, APIs predecibles y composición sobre abstracciones innecesarias.",
    status: "Estado del lanzamiento",
    statusBody: "La versión 0.1.0 está siendo validada para el primer lanzamiento público. Los paquetes todavía no están disponibles en npm y las APIs públicas aún pueden cambiar antes de la publicación.",
  },
} as const;

export default function IntroductionPage() {
  const { language } = useLanguage();
  const text = copy[language];
  const packages = [
    ["@syrax_cold/syrax", text.complete],
    ["@syrax_cold/syrax-ui", text.ui],
    ["@syrax_cold/syrax-tools", text.tools],
  ];

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">{text.breadcrumb}</span>
        <h1>{text.title}</h1>
        <p>{text.lead}</p>
      </header>

      <section className="preview-section">
        <h2>{text.architecture}</h2>
        <div className="table-wrapper">
          <table className="props-table">
            <thead><tr><th>{text.package}</th><th>{text.choose}</th></tr></thead>
            <tbody>
              {packages.map(([name, description]) => (
                <tr key={name}><td><code>{name}</code></td><td>{description}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>{text.boundaries}</h2>
        <p className="description">{text.boundariesBody}</p>
      </section>

      <section className="preview-section">
        <h2>{text.principles}</h2>
        <p className="description">{text.principlesBody}</p>
      </section>

      <section className="preview-section">
        <h2>{text.status}</h2>
        <p className="description">{text.statusBody}</p>
      </section>
    </article>
  );
}
