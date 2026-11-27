// A Next.js app using the design system: the styles once at the root, then the parts anywhere.
import "@temet-ai/design/styles.css";
import "@temet-ai/design/base.css";
import "@temet-ai/design/fonts.css";
import type { ReactNode } from "react";

export default function Root({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
