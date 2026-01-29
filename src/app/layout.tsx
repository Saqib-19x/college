import type { Metadata } from "next";

import { Toaster } from "sonner";

import { RootShell } from "@/components/root-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "College ERM",
  description: "College enterprise resource management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <RootShell>{children}</RootShell>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
