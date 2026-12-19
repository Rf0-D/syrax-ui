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
    label: "nav.gettingStarted",
    defaultOpen: true,

    children: [
      {
        type: "page",
        id: "introduction",
        label: "nav.introduction",
      },
      {
        type: "page",
        id: "installation",
        label: "nav.installation",
      },
      {
        type: "page",
        id: "styling",
        label: "nav.styling",
      },
      {
        type: "page",
        id: "theming",
        label: "nav.theming",
      },
      {
        type: "page",
        id: "customization",
        label: "nav.customization",
      },
    ],
  },

  {
    type: "group",
    id: "components",
    label: "nav.components",

    children: [
      {
        type: "page",
        id: "button",
        label: "nav.button",
      },
      {
        type: "page",
        id: "input",
        label: "nav.input",
      },
      {
        type: "page",
        id: "card",
        label: "nav.card",
      },
      {
        type: "page",
        id: "dialog",
        label: "nav.dialog",
      },
      {
        type: "page",
        id: "dropdownMenu",
        label: "nav.dropdownMenu",
      },
    ],
  },

  {
    type: "group",
    id: "tools",
    label: "nav.tools",

    children: [
      {
        type: "page",
        id: "toolsIntroduction",
        label: "nav.introduction",
      },

      /* ========================================
         Server tools
         ======================================== */

      {
        type: "group",
        id: "server-tools",
        label: "nav.server",

        children: [
          {
            type: "group",
            id: "server-request-manager",
            label: "nav.serverRequestManager",

            children: [
              {
                type: "page",
                id: "serverRequestManager",
                label: "nav.overview",
              },
              {
                type: "page",
                id: "serverRequestManagerQuickStart",
                label: "nav.quickStart",
              },
              {
                type: "pending",
                id: "server-request-configuration",
                label: "nav.configuration",
              },
              {
                type: "pending",
                id: "server-request-authentication",
                label: "nav.authentication",
              },
              {
                type: "pending",
                id: "server-request-http-methods",
                label: "nav.httpMethods",
              },
              {
                type: "pending",
                id: "server-request-caching",
                label: "nav.cachingRevalidation",
              },
              {
                type: "pending",
                id: "server-request-hosts",
                label: "nav.multipleHosts",
              },
              {
                type: "pending",
                id: "server-request-uploads",
                label: "nav.fileUploads",
              },
              {
                type: "pending",
                id: "server-request-errors",
                label: "nav.errorHandling",
              },
              {
                type: "page",
                id: "serverRequestManagerApiReference",
                label: "nav.apiReference",
              },
            ],
          },

          /* ========================================
             Infinite list wrapper
             ======================================== */

          {
            type: "group",
            id: "server-infinity-list",
            label: "nav.severInfinityList",

            children: [
              {
                type: "page",
                id: "severInfinityList",
                label: "nav.overview",
              },
              {
                type: "page",
                id: "severInfinityListQuickStart",
                label: "nav.quickStart",
              },
              {
                type: "page",
                id: "severInfinityListCoreConcepts",
                label: "nav.coreConcepts",
              },
              {
                type: "page",
                id: "severInfinityListGuides",
                label: "nav.guides",
              },
              {
                type: "page",
                id: "severInfinityListExamples",
                label: "nav.examples",
              },
              {
                type: "page",
                id: "severInfinityListApi",
                label: "nav.apiReference",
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
        label: "nav.client",
      },
      {
        type: "pending",
        id: "hooks",
        label: "nav.hooks",
      },
    ],
  },
] as const satisfies readonly NavigationNode[];
