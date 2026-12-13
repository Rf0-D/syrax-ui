import type {
  NavigationNode,
} from "./navigation.types";

/* ========================================
   Documentation navigation
   ======================================== */

export const navigationConfig = [
  {
    type: "group",
    id: "getting-started",
    label: "Getting Started",
    defaultOpen: true,

    children: [
      {
        type: "page",
        id: "introduction",
        label: "Introduction",
      },
      {
        type: "page",
        id: "installation",
        label: "Installation",
      },
      {
        type: "page",
        id: "styling",
        label: "Styling",
      },
      {
        type: "page",
        id: "theming",
        label: "Theming",
      },
      {
        type: "page",
        id: "customization",
        label: "Customization",
      },
    ],
  },

  {
    type: "group",
    id: "components",
    label: "Components",

    children: [
      {
        type: "page",
        id: "button",
        label: "Button",
      },
      {
        type: "page",
        id: "input",
        label: "Input",
      },
      {
        type: "page",
        id: "card",
        label: "Card",
      },
      {
        type: "page",
        id: "dialog",
        label: "Dialog",
      },
      {
        type: "page",
        id: "dropdownMenu",
        label: "DropdownMenu",
      },
    ],
  },

  {
    type: "group",
    id: "tools",
    label: "Tools",

    children: [
      {
        type: "page",
        id: "toolsIntroduction",
        label: "Introduction",
      },

      /* ========================================
         Server tools
         ======================================== */

      {
        type: "group",
        id: "server-tools",
        label: "Server",

        children: [
          {
            type: "group",
            id: "server-request-manager",
            label: "ServerRequestManager",

            children: [
              {
                type: "page",
                id: "serverRequestManager",
                label: "Overview",
              },
              {
                type: "page",
                id: "serverRequestManagerQuickStart",
                label: "Quick Start",
              },
              {
                type: "pending",
                id: "server-request-configuration",
                label: "Configuration",
              },
              {
                type: "pending",
                id: "server-request-authentication",
                label: "Authentication",
              },
              {
                type: "pending",
                id: "server-request-http-methods",
                label: "HTTP Methods",
              },
              {
                type: "pending",
                id: "server-request-caching",
                label: "Caching & Revalidation",
              },
              {
                type: "pending",
                id: "server-request-hosts",
                label: "Multiple Hosts",
              },
              {
                type: "pending",
                id: "server-request-uploads",
                label: "File Uploads",
              },
              {
                type: "pending",
                id: "server-request-errors",
                label: "Error Handling",
              },
              {
                type: "page",
                id: "serverRequestManagerApiReference",
                label: "API Reference",
              },
            ],
          },

          /* ========================================
             Infinite list wrapper
             ======================================== */

          {
            type: "group",
            id: "server-infinity-list",
            label: "SeverInfinityList",

            children: [
              {
                type: "page",
                id: "severInfinityList",
                label: "Overview",
              },
              {
                type: "pending",
                id: "infinite-list-quick-start",
                label: "Quick Start",
              },
              {
                type: "pending",
                id: "infinite-list-pagination",
                label: "Pagination",
              },
              {
                type: "pending",
                id: "infinite-list-scroll",
                label: "Infinite Scroll",
              },
              {
                type: "pending",
                id: "infinite-list-filters",
                label: "Filters & Search",
              },
              {
                type: "pending",
                id: "infinite-list-loading",
                label: "Loading & Empty States",
              },
              {
                type: "pending",
                id: "infinite-list-adapters",
                label: "Response Adapters",
              },
              {
                type: "pending",
                id: "infinite-list-caching",
                label: "Cache & Refresh",
              },
              {
                type: "pending",
                id: "infinite-list-examples",
                label: "Examples",
              },
              {
                type: "pending",
                id: "infinite-list-api",
                label: "API Reference",
              },
            ],
          },
        ],
      },

      /* ========================================
         Future tools
         ======================================== */

      {
        type: "pending",
        id: "client-tools",
        label: "Client",
      },
      {
        type: "pending",
        id: "hooks",
        label: "Hooks",
      },
    ],
  },
] as const satisfies readonly NavigationNode[];