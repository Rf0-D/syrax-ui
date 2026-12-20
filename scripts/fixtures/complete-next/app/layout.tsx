import type { ReactNode } from "react";
import "@syrax_cold/syrax/styles.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
