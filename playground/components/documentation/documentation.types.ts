import type { ReactNode } from "react";

/* ========================================
   Documentation page
   ======================================== */

export interface DocsPageProps {
  title: string;
  description?: string;
  breadcrumb?: string;
  children: ReactNode;
}

/* ========================================
   Documentation section
   ======================================== */

export interface DocsSectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

/* ========================================
   Code blocks
   ======================================== */

export type DocsCodeLanguage =
  | "typescript"
  | "tsx"
  | "javascript"
  | "jsx"
  | "bash"
  | "json"
  | "css"
  | "html"
  | "text";

export interface DocsCodeProps {
  code: string;
  language?: DocsCodeLanguage;
  filename?: string;
}

/* ========================================
   Callouts
   ======================================== */

export type DocsCalloutVariant =
  | "info"
  | "tip"
  | "warning"
  | "danger";

export interface DocsCalloutProps {
  variant?: DocsCalloutVariant;
  title?: string;
  children: ReactNode;
}

/* ========================================
   Table of contents
   ======================================== */

export interface DocsHeading {
  id: string;
  title: string;
  level: number;
}

export interface DocsTableOfContentsProps {
  headings: readonly DocsHeading[];
  activeId?: string;
  onNavigate: (id: string) => void;
}

/* ========================================
   Documentation navigation
   ======================================== */

export interface DocsPageLink {
  title: string;
  href: string;
  description?: string;
}

export interface DocsPaginationProps {
  previous?: DocsPageLink;
  next?: DocsPageLink;
}

/* ========================================
   Documentation layout
   ======================================== */

export interface DocsLayoutProps {
  children: ReactNode;
  pageKey?: string;
}
