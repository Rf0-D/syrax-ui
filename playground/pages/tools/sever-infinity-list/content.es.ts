import type { DocumentationContent } from "./content.types";

const es = {
  overview: {
    title: "SeverInfinityList",
    description: "Una lista infinita orientada al servidor para APIs numeradas en aplicaciones Next.js App Router.",
    sections: [
      {
        id: "compatibility",
        title: "Compatibilidad con Next.js",
        paragraphs: [
          "El componente de producción requiere Next.js App Router y componentes servidor compatibles. La vista interactiva se ejecuta en este playground Vite y simula respuestas con datos locales; no importa la entrada exclusiva de servidor.",
        ],
        callout: {
          variant: "warning",
          body: "El nombre público verificado es `SeverInfinityList`. `ServerInfinityList` no está exportado actualmente.",
        },
      },
      {
        id: "example-flow",
        title: "Cómo funciona el ejemplo",
        paragraphs: [
          "Al llegar al final aumenta el valor `page` simulado y agrega otra página local sin quitar publicaciones anteriores. En producción, el trigger modifica la URL, Next.js renderiza la página siguiente en servidor y el acumulador conserva las anteriores.",
          "Cambia el tamaño o restablece la vista para volver a página 1. La pestaña Código muestra la API pública real usada en un componente servidor de Next.js.",
        ],
      },
      {
        id: "building-blocks",
        title: "Seis bloques principales",
        table: {
          columns: ["Bloque", "Entorno", "Responsabilidad"],
          rows: [
            ["List", "Servidor", "Wrapper Suspense público e identidad de lista"],
            ["Content", "Servidor", "Obtiene, normaliza, valida y renderiza una página"],
            ["Accumulator", "Cliente", "Conserva páginas renderizadas anteriores"],
            ["Trigger", "Cliente", "Observa el viewport o muestra el botón manual"],
            ["Loading", "Compartido", "Indicador accesible predeterminado"],
            ["Reset", "Cliente", "Devuelve una recarga posterior a página 1"],
          ],
        },
        quickStartLink: "Continúa con Inicio rápido.",
      },
    ],
  },
  "quick-start": {
    title: "Inicio rápido",
    description: "Instala el paquete necesario y renderiza una lista completa basada en páginas.",
    sections: [
      {
        id: "requirements",
        title: "Requisitos",
        paragraphs: [
          "`SeverInfinityList` requiere React 18 o 19 y Next.js App Router compatible.",
        ],
        code: "install",
        language: "bash",
      },
      {
        id: "styles",
        title: "Importa estilos una vez",
        paragraphs: [
          "Importa la hoja independiente de Tools desde el layout raíz.",
        ],
        code: "rootLayout",
        language: "tsx",
      },
      {
        id: "minimal-example",
        title: "Ejemplo mínimo completo",
        paragraphs: [
          "Un endpoint absoluto no necesita manager, provider, módulo de inicialización ni fetcher personalizado. `endpoint` e `item` son obligatorios; cada elemento necesita un `id` válido o `getItemKey`.",
        ],
        code: "quickStart",
        language: "tsx",
      },
      {
        id: "result",
        title: "Resultado",
        paragraphs: [
          "La primera página se renderiza detrás de Suspense. Cuando aparece el trigger, la URL avanza y agrega el nuevo contenido de servidor. Un fetcher devuelve `results`, `count` y opcionalmente `hasMore`.",
        ],
        code: "response",
        language: "json",
      },
    ],
  },
  "core-concepts": {
    title: "Conceptos principales",
    description: "Los seis bloques internos que producen el comportamiento de lista infinita.",
    sections: [
      {
        id: "list",
        title: "List",
        paragraphs: [
          "`SeverInfinityList` es el componente servidor público. Deriva una identidad estable, valida el tamaño efectivo y renderiza `ServerListContent` dentro de Suspense con `fallback` o el loader predeterminado.",
          "Coordina el límite, pero no obtiene ni acumula páginas por sí mismo.",
        ],
      },
      {
        id: "content",
        title: "Content",
        paragraphs: [
          "`ServerListContent` se ejecuta en servidor. Lee la página numerada, usa un fetcher o `ServerRequestManager`, normaliza y valida, renderiza elementos y empaqueta una página.",
          "Los errores continúan hasta el límite React o Next.js más cercano.",
        ],
      },
      {
        id: "accumulator",
        title: "Accumulator",
        paragraphs: [
          "`ServerListAccumulator` es estado cliente interno indexado por página. Mantiene contenido React renderizado en servidor, inserta la página nueva y ordena por número.",
          "Guarda páginas renderizadas, no registros crudos, y no deduplica ni ofrece caché de datos.",
        ],
      },
      {
        id: "trigger",
        title: "Trigger",
        paragraphs: [
          "`ServerListInfiniteTrigger` controla la navegación cliente. En automático observa un centinela con `IntersectionObserver`; en manual o sin observer muestra un botón nativo.",
          "Avanza `pageParam` mediante `router.replace`, evita navegación repetida y nunca obtiene datos directamente.",
        ],
      },
      {
        id: "loading",
        title: "Loading",
        paragraphs: [
          "`ServerListLoading` es el estado compartido predeterminado. Suspense lo usa al inicio y el trigger durante una navegación pendiente.",
          "`fallback` y `loadingMore` reemplazan ambas apariciones por separado.",
        ],
      },
      {
        id: "reset",
        title: "Reset",
        paragraphs: [
          "`useServerListReset` se ejecuta en cliente. Con `resetOnRefresh`, recargar una página mayor que 1 elimina el parámetro, vuelve a página 1 y retrasa el trigger hasta terminar.",
          "Reinicia navegación; no invalida cachés del framework o backend.",
        ],
      },
    ],
  },
  guides: {
    title: "Guías",
    description: "Patrones enfocados para paginación, carga, filtros, respuestas, caché y estilos.",
    sections: [
      {
        id: "endpoints-auth",
        title: "Endpoints y autenticación",
        paragraphs: [
          "Los endpoints absolutos funcionan directamente. Para uno relativo, pasa un `host` absoluto, configura un `baseURL` compartido o define `SYRAX_SERVER_BASE_URL` solo en servidor.",
          "Usa `access` y `getAccessToken` para resolver credenciales dentro de cada petición. Si faltan credenciales se lanza un error; las respuestas autenticadas usan siempre `no-store`.",
        ],
        code: "authentication",
        language: "tsx",
      },
      {
        id: "pagination",
        title: "Paginación",
        paragraphs: [
          "Solo admite páginas numeradas. `pageSize` vale 9; valores inválidos se convierten en 1. `hasMore` explícito tiene prioridad; de lo contrario se compara con `Math.ceil(count / pageSize)`.",
          "`pageParam` es la fuente de verdad para la clave de página de la URL y del backend. Cursor y offset no están implementados.",
        ],
        code: "pagePagination",
        language: "tsx",
      },
      {
        id: "infinite-scroll",
        title: "Desplazamiento infinito",
        paragraphs: [
          "La carga automática observa el viewport con `rootMargin` y `threshold`. Usa `autoLoad={false}` para un botón. La raíz no puede cambiarse a un contenedor anidado.",
        ],
        code: "infiniteScroll",
        language: "tsx",
      },
      {
        id: "filters-search",
        title: "Filtros y búsqueda",
        paragraphs: [
          "Pasa filtros mediante `params`. Cambiarlos crea otra identidad, pero la aplicación debe reiniciar la página, implementar controles y debounce, y aplicar filtros u orden en la API.",
        ],
        code: "search",
        language: "tsx",
      },
      {
        id: "loading-empty",
        title: "Carga y estado vacío",
        paragraphs: [
          "Usa `fallback`, `loadingMore`, `noDataMessage` y `endMessage`. Los errores requieren el `error.tsx` de Next.js; `retryLabel` solo cubre una navegación que no avanzó.",
        ],
        code: "customStates",
        language: "tsx",
      },
      {
        id: "response-adapters",
        title: "Adaptadores de respuesta",
        paragraphs: [
          "Los adaptadores convierten datos a `{ results, count, hasMore? }`. La ruta predeterminada entiende Syrax, estilo Django y count genérico. Los fetchers ya devuelven el contrato y omiten adaptadores.",
        ],
        code: "customAdapter",
        language: "typescript",
      },
      {
        id: "cache-refresh",
        title: "Caché y actualización",
        paragraphs: [
          "Las peticiones públicas usan `no-store` por defecto. Tags o revalidación positiva activan la caché nativa de Next.js. Las peticiones autenticadas permanecen en `no-store` y las combinaciones contradictorias se normalizan. `resetKey` no invalida datos de Next.js.",
        ],
        code: "requestManager",
        language: "tsx",
      },
      {
        id: "styling-customization",
        title: "Estilos y personalización",
        paragraphs: [
          "Importa `@syrax_cold/syrax-tools/styles.css`, sobrescribe tokens `--syrax-tools-*` y usa `className`, `listClassName` o `itemWrapperClassName`. `listClassName` reemplaza la clase de layout predeterminada.",
        ],
        code: "styles",
        language: "tsx",
      },
    ],
  },
  examples: {
    title: "Ejemplos",
    description: "Una colección pequeña de patrones distintos soportados por la API actual.",
    sections: [
      {
        id: "real-world",
        title: "Publicaciones autenticadas por ciudad",
        paragraphs: [
          "Autenticación local, filtros, tags y estados visuales se componen sin infraestructura Syrax específica de la aplicación.",
        ],
        code: "antu",
        language: "tsx",
      },
      {
        id: "basic",
        title: "Lista infinita básica",
        paragraphs: [
          "Renderiza páginas numeradas en servidor y carga la siguiente cuando aparece el trigger.",
        ],
        code: "pagePagination",
        language: "tsx",
      },
      {
        id: "manual",
        title: "Carga manual",
        paragraphs: [
          "Desactiva la observación para mostrar un botón y conservar las páginas acumuladas.",
        ],
        code: "manualPagination",
        language: "tsx",
      },
      {
        id: "catalog",
        title: "Catálogo responsive",
        paragraphs: [
          "Usa clases consumidoras para el grid. La lista no elimina productos duplicados entre páginas.",
        ],
        code: "grid",
        language: "tsx",
      },
      {
        id: "search",
        title: "Búsqueda y filtros",
        paragraphs: [
          "Mantén filtros en la URL con un formulario GET y reinicia la paginación al aplicar valores.",
        ],
        code: "search",
        language: "tsx",
      },
      {
        id: "adapter",
        title: "Adaptador personalizado",
        paragraphs: [
          "Normaliza un envelope del backend antes de la validación en runtime.",
        ],
        code: "customAdapter",
        language: "typescript",
      },
      {
        id: "states",
        title: "Carga y vacío personalizados",
        paragraphs: [
          "Reemplaza de forma independiente carga inicial/adicional, vacío y final.",
        ],
        code: "customStates",
        language: "tsx",
      },
    ],
  },
  "api-reference": {
    title: "Referencia de API",
    description: "Exports públicos, propiedades, valores predeterminados y contratos.",
    sections: [
      {
        id: "exports",
        title: "Exports públicos",
        table: {
          columns: ["Export", "Clase", "Descripción"],
          rows: [
            ["SeverInfinityList", "Componente", "Wrapper servidor genérico asíncrono"],
            ["createServerListSearchParams", "Función", "Serializa `ServerListParams`"],
            ["djangoPaginationAdapter", "Función", "Normaliza una respuesta Django"],
            ["SeverInfinityListProps", "Tipo", "Propiedades del componente"],
            ["ServerListParams", "Tipo", "Registro query de strings/arrays"],
            ["ServerListResponse", "Interfaz", "Respuesta paginada normalizada"],
            ["ServerListResponseAdapter", "Tipo", "Callback adaptador"],
            ["ServerListFetcher", "Tipo", "Fuente async personalizada"],
            ["ServerListFetcherOptions", "Interfaz", "Argumentos del fetcher"],
            ["ServerListRenderer", "Tipo", "Callback de elementos"],
            ["DjangoPaginationResponse", "Interfaz", "Envelope Django REST Framework"],
          ],
        },
      },
      {
        id: "request-pagination-props",
        title: "Solicitud y paginación",
        table: {
          columns: ["Propiedad", "Tipo", "Default", "Obligatoria", "Descripción"],
          rows: [
            ["endpoint", "string", "—", "Sí", "URL absoluta o endpoint relativo"],
            ["params", "ServerListParams", "{}", "No", "Filtros y página actual"],
            ["access", "boolean", "false", "No", "Solicita autenticación bearer"],
            ["host", "string", "default", "No", "URL base absoluta o alias configurado"],
            ["cache", "ServerRequestCache", "política manager", "No", "Política fetch delegada"],
            ["serverTag", "string[]", "undefined", "No", "Tags de caché Next.js"],
            ["revalidate", "number | false", "undefined", "No", "Revalidación Next.js"],
            ["requestManager", "ServerRequestManager", "resuelto internamente", "No", "Manager explícito"],
            ["getAccessToken", "() => token", "undefined", "No", "Proveedor de token por petición"],
            ["getHeaders", "(context) => HeadersInit", "undefined", "No", "Cabeceras por petición"],
            ["onUnauthorized", "() => void", "undefined", "No", "Maneja HTTP 401"],
            ["fetcher", "ServerListFetcher<TData>", "undefined", "No", "Reemplaza al manager"],
            ["responseAdapter", "ServerListResponseAdapter<TData>", "normalizador interno", "No", "Normaliza datos"],
            ["pageSize", "number", "9", "No", "Tamaño entero positivo"],
            ["pageParam", "string", "page", "No", "Clave de URL"],
          ],
        },
      },
      {
        id: "rendering-state-props",
        title: "Renderizado y estados",
        table: {
          columns: ["Propiedad", "Tipo", "Default", "Obligatoria", "Descripción"],
          rows: [
            ["getItemKey", "(item) => Key", "item.id", "No", "Clave estable"],
            ["item", "ServerListRenderer<TData>", "—", "Sí", "Renderiza elemento, índice global y resultados actuales"],
            ["header", "(count) => ReactNode", "undefined", "No", "Contenido sobre la lista"],
            ["fallback", "ReactNode", "loader", "No", "Fallback Suspense inicial"],
            ["loadingMore", "ReactNode", "loader", "No", "Carga de página siguiente"],
            ["noDataMessage", "ReactNode", "No data available.", "No", "Contenido vacío"],
            ["endMessage", "ReactNode", "mensaje final", "No", "Contenido completado"],
            ["className", "string", "syrax-tools-list", "No", "Clase exterior"],
            ["listClassName", "string", "syrax-tools-list-items", "No", "Clase del contenedor"],
            ["itemWrapperClassName", "string", "undefined", "No", "Clase de cada wrapper"],
            ["keyPrefix", "string", "endpoint", "No", "Prefijo de clave"],
          ],
        },
      },
      {
        id: "behavior-props",
        title: "Observador, reinicio y etiquetas",
        table: {
          columns: ["Propiedad", "Tipo", "Default", "Obligatoria", "Descripción"],
          rows: [
            ["rootMargin", "string", "100px", "No", "Margen del observer"],
            ["threshold", "number", "0", "No", "Umbral del observer"],
            ["autoLoad", "boolean", "true", "No", "Carga automática"],
            ["resetOnRefresh", "boolean", "true", "No", "Vuelve a página 1 al recargar"],
            ["resetKey", "string | number", "undefined", "No", "Cambia identidad"],
            ["loadMoreLabel", "string", "Load more", "No", "Etiqueta manual"],
            ["retryLabel", "string", "Retry", "No", "Etiqueta de reintento"],
          ],
        },
      },
      {
        id: "callbacks",
        title: "Contratos de callbacks",
        table: {
          columns: ["Tipo", "Firma", "Retorno"],
          rows: [
            ["ServerListFetcher<TData>", "(options: ServerListFetcherOptions)", "Promise<ServerListResponse<TData>>"],
            ["ServerListRenderer<TData>", "(item, index, results)", "ReactNode"],
            ["ServerListResponseAdapter<TData>", "(response: unknown)", "ServerListResponse<TData>"],
            ["createServerListSearchParams", "(params: ServerListParams)", "URLSearchParams"],
          ],
        },
        callout: {
          variant: "warning",
          body: "Accumulator, trigger, hook de reset, loader y normalizador predeterminado son detalles internos, no imports públicos.",
        },
      },
    ],
  },
} as const satisfies DocumentationContent;

export default es;

