import type { Metadata, Viewport } from "next";
import { baseMetadata, baseViewport, rootFontVariables } from "@/lib/root-config";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

export default function RootGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it-CH" data-scroll-behavior="smooth" className={rootFontVariables}>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
