import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ErmSection } from "@/components/erm-section";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-background/80 p-4">
        <div>
          <h2 className="text-lg font-semibold">College ERM overview</h2>
          <p className="text-sm text-muted-foreground">
            Campus pulse, quick actions, and module shortcuts.
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/demo">Show demo</Link>
        </Button>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Active students", value: "5,214", delta: "+112" },
          { label: "Faculty", value: "214", delta: "+6" },
          { label: "Open applications", value: "1,042", delta: "+48" },
          { label: "Outstanding dues", value: "$184k", delta: "-3%" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div className="text-2xl font-semibold">{stat.value}</div>
              <Badge variant="secondary">{stat.delta}</Badge>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.5fr,1fr]">
        <ErmSection
          title="Campus pulse"
          description="Quick signals from key operations across the college."
          highlights={[
            "Admissions reviews on track",
            "Attendance compliance 94%",
            "Exam schedule approved",
            "Library footfall steady",
            "Placement week starts Monday",
          ]}
          metrics={[
            { label: "Applicants processed", value: "742 / 880" },
            { label: "Classes scheduled", value: "186" },
            { label: "Payments this week", value: "$96k" },
          ]}
        />
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Quick actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "Publish admission merit list",
              "Generate hall tickets",
              "Send attendance alerts",
              "Run fee due report",
            ].map((action) => (
              <Button
                key={action}
                variant="outline"
                className="w-full justify-start"
              >
                {action}
              </Button>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          {
            title: "Admissions",
            items: [
              "Online application",
              "Merit list workflows",
              "Seat allocation",
            ],
          },
          {
            title: "Academics",
            items: ["Course setup", "Timetables", "Faculty allocation"],
          },
          {
            title: "Attendance",
            items: ["Student tracking", "Shortage alerts", "Eligibility rules"],
          },
          {
            title: "Exams",
            items: ["Scheduling", "Marks entry", "Result publishing"],
          },
          {
            title: "Finance",
            items: ["Fee plans", "Payments", "Receipts & invoices"],
          },
          {
            title: "HRMS",
            items: ["Recruitment", "Payroll", "Workload analysis"],
          },
        ].map((module) => (
          <Card key={module.title}>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                {module.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {module.items.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
