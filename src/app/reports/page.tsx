"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const REPORT_TYPES = [
  { id: "r1", name: "Academic performance", category: "Academic", lastRun: "2 min ago" },
  { id: "r2", name: "Attendance trends", category: "Attendance", lastRun: "1 hour ago" },
  { id: "r3", name: "Financial summary", category: "Finance", lastRun: "Today 9 AM" },
  { id: "r4", name: "Admission statistics", category: "Admissions", lastRun: "Yesterday" },
  { id: "r5", name: "Faculty workload", category: "HRMS", lastRun: "2 days ago" },
]

export default function ReportsPage() {
  const [generateOpen, setGenerateOpen] = useState(false)
  const [reportType, setReportType] = useState("")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const handleGenerate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setGenerateOpen(false)
    setReportType("")
    setDateFrom("")
    setDateTo("")
    toast.success("Report generated", {
      description: "Download started. Custom filters applied.",
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Dashboards live
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">24</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Custom reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">118</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Last refresh
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">2 min</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Scheduled (week)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">12</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics">
        <TabsList>
          <TabsTrigger value="analytics">Analytics dashboard</TabsTrigger>
          <TabsTrigger value="reports">Report generation</TabsTrigger>
        </TabsList>
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reports & analytics</CardTitle>
              <p className="text-sm text-muted-foreground">
                Academic performance, attendance trends, financial summaries, admission statistics, faculty workload. Custom report builder available.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Academic performance", value: "94% pass rate", trend: "+2%" },
                  { title: "Attendance (term)", value: "94%", trend: "Stable" },
                  { title: "Fee collection", value: "₹412k", trend: "+8%" },
                  { title: "Admissions (intake)", value: "468 / 520", trend: "90%" },
                  { title: "Faculty workload", value: "Balanced", trend: "OK" },
                  { title: "Placement rate", value: "78%", trend: "+5%" },
                ].map((item) => (
                  <Card key={item.title}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                      <span className="text-xl font-semibold">{item.value}</span>
                      <Badge variant="secondary">{item.trend}</Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Generate report</CardTitle>
              <Dialog open={generateOpen} onOpenChange={setGenerateOpen}>
                <DialogTrigger asChild>
                  <Button>Generate report</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Custom report</DialogTitle>
                    <DialogDescription>
                      Select report type and date range. Export as PDF or CSV.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleGenerate} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Report type</Label>
                      <Select required value={reportType} onValueChange={setReportType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select report" />
                        </SelectTrigger>
                        <SelectContent>
                          {REPORT_TYPES.map((r) => (
                            <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>From</Label>
                        <Input
                          type="date"
                          value={dateFrom}
                          onChange={(e) => setDateFrom(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label>To</Label>
                        <Input
                          type="date"
                          value={dateTo}
                          onChange={(e) => setDateTo(e.target.value)}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setGenerateOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Generate & download</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="p-3 text-left font-medium">Report</th>
                      <th className="p-3 text-left font-medium">Category</th>
                      <th className="p-3 text-left font-medium">Last run</th>
                      <th className="p-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {REPORT_TYPES.map((r) => (
                      <tr key={r.id} className="border-b">
                        <td className="p-3 font-medium">{r.name}</td>
                        <td className="p-3 text-muted-foreground">{r.category}</td>
                        <td className="p-3 text-muted-foreground">{r.lastRun}</td>
                        <td className="p-3 text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.success("Report generated", { description: r.name })}
                          >
                            Run
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
