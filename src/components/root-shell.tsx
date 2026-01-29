"use client";

import { usePathname } from "next/navigation";

import { ErmShell } from "@/components/erm-shell";

export function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/demo") return <>{children}</>;
  return <ErmShell>{children}</ErmShell>;
}
