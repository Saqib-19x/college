import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/demo", label: "Demo" },
  { href: "/admissions", label: "Admissions" },
  { href: "/students", label: "Student Profiles" },
  { href: "/academics", label: "Academics" },
  { href: "/attendance", label: "Attendance" },
  { href: "/exams", label: "Exams & Results" },
  { href: "/lms", label: "LMS" },
  { href: "/finance", label: "Fees & Finance" },
  { href: "/hrms", label: "HRMS" },
  { href: "/library", label: "Library" },
  { href: "/hostel-transport", label: "Hostel & Transport" },
  { href: "/placements", label: "Placements" },
  { href: "/alumni", label: "Alumni" },
  { href: "/communications", label: "Communications" },
  { href: "/reports", label: "Reports" },
  { href: "/access-control", label: "Access Control" },
];

export function ErmShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-6 py-8">
        <aside className="hidden w-64 flex-shrink-0 flex-col gap-6 lg:flex">
          <div className="rounded-xl border bg-background p-4">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Lakeside College
            </p>
            <h1 className="text-lg font-semibold">College ERM</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Unified platform for admissions, academics, and campus operations.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary">Spring 2026</Badge>
              <Badge variant="outline">Audit ready</Badge>
            </div>
          </div>
          <nav className="flex flex-col gap-1 rounded-xl border bg-background p-2">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant="ghost"
                className="justify-start"
              >
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
          <div className="rounded-xl border bg-background p-4 text-sm">
            <p className="font-medium">Next milestone</p>
            <p className="text-muted-foreground">
              Accreditation report due in 12 days.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm font-medium">Good morning, Registrar</p>
                <p className="text-xs text-muted-foreground">
                  Campus systems are online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Generate report
              </Button>
              <Button size="sm">New intake</Button>
            </div>
          </header>

          <Separator />
          {children}
        </div>
      </div>
    </div>
  );
}
