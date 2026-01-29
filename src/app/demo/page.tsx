import Link from "next/link";

import {
  BookOpen,
  Bus,
  Building2,
  Calendar,
  ClipboardList,
  CreditCard,
  FileCheck,
  GraduationCap,
  LayoutDashboard,
  Library,
  Mail,
  Megaphone,
  Shield,
  Users,
  BarChart3,
  UserPlus,
  FileText,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const MODULES = [
  {
    letter: "A",
    title: "Admission Management",
    href: "/admissions",
    icon: FileCheck,
    features: [
      "Online application forms",
      "Eligibility validation",
      "Merit list / entrance exam integration",
      "Seat allocation & counseling",
      "Document upload & verification",
      "Admission confirmation & fee collection",
      "Automated admission status tracking",
    ],
  },
  {
    letter: "B",
    title: "Student Registration & Profile",
    href: "/students",
    icon: UserPlus,
    features: [
      "Student onboarding after admission",
      "Unique student ID generation",
      "Course / program registration",
      "Semester & subject enrolment",
      "Personal, academic & document records",
      "ID card generation",
    ],
  },
  {
    letter: "C",
    title: "Academic Management",
    href: "/academics",
    icon: BookOpen,
    features: [
      "Course & curriculum setup",
      "Academic calendar management",
      "Class scheduling & timetable generation",
      "Faculty allocation",
      "Credit system & grading rules",
      "Learning outcomes mapping",
    ],
  },
  {
    letter: "D",
    title: "Attendance Management",
    href: "/attendance",
    icon: ClipboardList,
    features: [
      "Student attendance (manual / biometric / RFID)",
      "Faculty attendance",
      "Attendance analytics & reports",
      "Shortage alerts (SMS / Email)",
      "Integration with examination eligibility rules",
    ],
  },
  {
    letter: "E",
    title: "Examination & Evaluation",
    href: "/exams",
    icon: FileText,
    features: [
      "Exam scheduling",
      "Hall ticket generation",
      "Internal & external assessments",
      "Marks entry & moderation",
      "Grade calculation & result publishing",
      "Revaluation & backlog handling",
      "Transcript & certificate generation",
    ],
  },
  {
    letter: "F",
    title: "Learning Management System (LMS)",
    href: "/lms",
    icon: GraduationCap,
    features: [
      "Course content upload (notes, videos, links)",
      "Assignments & submissions",
      "Online quizzes & exams",
      "Discussion forums",
      "Faculty–student communication",
      "Progress tracking",
    ],
  },
  {
    letter: "G",
    title: "Fee & Finance Management",
    href: "/finance",
    icon: CreditCard,
    features: [
      "Fee structure definition",
      "Online payment gateway integration",
      "Scholarships & fee waivers",
      "Installment management",
      "Receipts & invoices",
      "Outstanding dues tracking",
      "Financial reports",
    ],
  },
  {
    letter: "H",
    title: "Human Resource (HRMS)",
    href: "/hrms",
    icon: Users,
    features: [
      "Faculty & staff profiles",
      "Recruitment & onboarding",
      "Payroll management",
      "Leave & attendance",
      "Performance appraisal",
      "Faculty workload management",
    ],
  },
  {
    letter: "I",
    title: "Library Management",
    href: "/library",
    icon: Library,
    features: [
      "Book & digital resource catalog",
      "Issue / return tracking",
      "Fine calculation",
      "Student & staff access control",
      "E-library integration",
      "Inventory reports",
    ],
  },
  {
    letter: "J",
    title: "Hostel & Transport",
    href: "/hostel-transport",
    icon: Bus,
    features: [
      "Hostel: Room allocation, hostel fees, attendance & visitor logs",
      "Transport: Route & vehicle management, student registration, driver & vehicle details",
    ],
  },
  {
    letter: "K",
    title: "Placement & Career Services",
    href: "/placements",
    icon: Building2,
    features: [
      "Student skill profiles",
      "Resume management",
      "Internship tracking",
      "Company database",
      "Placement drives & scheduling",
      "Offer letter & statistics reporting",
    ],
  },
  {
    letter: "L",
    title: "Alumni Management",
    href: "/alumni",
    icon: Users,
    features: [
      "Alumni database",
      "Networking & events",
      "Donations & contributions",
      "Career tracking",
    ],
  },
  {
    letter: "M",
    title: "Communication & Notifications",
    href: "/communications",
    icon: Megaphone,
    features: [
      "SMS / Email / App notifications",
      "Announcements & circulars",
      "Emergency alerts",
      "Parent communication portal",
    ],
  },
  {
    letter: "N",
    title: "Reports & Analytics",
    href: "/reports",
    icon: BarChart3,
    features: [
      "Academic performance analytics",
      "Attendance trends",
      "Financial summaries",
      "Admission statistics",
      "Faculty workload analysis",
      "Custom report generation",
    ],
  },
  {
    letter: "O",
    title: "User Roles & Access Control",
    href: "/access-control",
    icon: Shield,
    features: [
      "Admin, Faculty, Students, Parents",
      "Finance team, HR team, Librarian",
      "Role-based permissions & data security",
    ],
  },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/60 to-background">
      {/* Hero */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">College ERM</h1>
              <p className="text-xs text-muted-foreground">Lakeside College</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Back to dashboard</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/">Open ERM</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Intro */}
        <section className="mb-16 text-center">
          <Badge variant="secondary" className="mb-4">
            Product overview
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            College ERM – Component & feature overview
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A unified platform for admissions, academics, fees, HR, library, placements, and more.
            Built with shadcn/ui. Click any module to open it in the app.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">Show demo – Open ERM</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admissions">Admissions</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/students">Students</Link>
            </Button>
          </div>
        </section>

        <Separator className="mb-12" />

        {/* Module cards */}
        <section className="space-y-10">
          <h3 className="text-xl font-semibold">Modules (A–O)</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Card key={mod.letter} className="overflow-hidden transition-shadow hover:shadow-md">
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-6 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="font-mono">
                          {mod.letter}
                        </Badge>
                        <CardTitle className="text-base">{mod.title}</CardTitle>
                      </div>
                      <CardDescription className="mt-1">
                        <Link
                          href={mod.href}
                          className="text-primary underline-offset-4 hover:underline"
                        >
                          Open in app →
                        </Link>
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {mod.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="secondary" size="sm" className="mt-4 w-full" asChild>
                      <Link href={mod.href}>View {mod.title.split(" ")[0]}</Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-2xl border bg-muted/40 p-8 text-center">
          <h3 className="mb-2 text-xl font-semibold">Ready to use the full ERM?</h3>
          <p className="mb-6 text-muted-foreground">
            Open the dashboard and explore admissions, students, academics, finance, and more.
          </p>
          <Button size="lg" asChild>
            <Link href="/">Open ERM dashboard</Link>
          </Button>
        </section>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        College ERM · Lakeside College · Built with shadcn/ui
      </footer>
    </div>
  );
}
