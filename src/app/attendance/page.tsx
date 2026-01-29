"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { courses, students } from "@/lib/data"

const SAMPLE_ATTENDANCE = students.slice(0, 10).map((s, i) => ({
  id: s.id,
  studentId: s.studentId,
  studentName: s.name,
  present: i % 5 !== 2,
  late: i % 5 === 1,
  leave: false,
}))

export default function AttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.code ?? "")
  const [records, setRecords] = useState(SAMPLE_ATTENDANCE)
  const [shortageTab, setShortageTab] = useState("students")

  const togglePresent = (id: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, present: !r.present, late: false, leave: false } : r
      )
    )
  }

  const markAllPresent = () => {
    setRecords((prev) => prev.map((r) => ({ ...r, present: true, late: false, leave: false })))
    toast.success("All marked present")
  }

  const sendShortageAlerts = () => {
    toast.success("Shortage alerts sent", {
      description: "SMS/Email sent to students below 75% attendance.",
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Student attendance (today)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">94%</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Faculty attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">96%</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Shortage alerts (term)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">128</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eligible for exams
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">98%</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="mark">
        <TabsList>
          <TabsTrigger value="mark">Mark attendance</TabsTrigger>
          <TabsTrigger value="shortage">Shortage report</TabsTrigger>
        </TabsList>
        <TabsContent value="mark" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <CardTitle>Class attendance</CardTitle>
                <input
                  type="date"
                  className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c.id} value={c.code}>{c.code} – {c.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" size="sm" onClick={markAllPresent}>
                Mark all present
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">Present</TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <Checkbox
                            checked={r.present}
                            onCheckedChange={() => togglePresent(r.id)}
                          />
                        </TableCell>
                        <TableCell className="font-mono">{r.studentId}</TableCell>
                        <TableCell>{r.studentName}</TableCell>
                        <TableCell>
                          {r.present ? (
                            r.late ? (
                              <Badge variant="secondary">Late</Badge>
                            ) : (
                              <Badge variant="default">Present</Badge>
                            )
                          ) : (
                            <Badge variant="outline">Absent</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                className="mt-4"
                onClick={() => toast.success("Attendance saved", { description: `${selectedCourse} – ${date}` })}
              >
                Save attendance
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="shortage" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Shortage report</CardTitle>
              <Button onClick={sendShortageAlerts}>Send shortage alerts (SMS/Email)</Button>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Students / faculty below 75% attendance. Alerts can be sent in bulk.
              </p>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Course / Dept</TableHead>
                      <TableHead>Attendance %</TableHead>
                      <TableHead>Shortfall</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "STU2024002", name: "Jonas Reeve", course: "CS101", pct: 68, shortfall: 7 },
                      { id: "STU2024005", name: "Rahul Singh", course: "EC201", pct: 72, shortfall: 3 },
                      { id: "EMP1004", name: "Dr. Raj Singh", course: "Engineering", pct: 70, shortfall: 5 },
                    ].map((row) => (
                      <TableRow key={row.id}>
                        <TableCell className="font-mono">{row.id}</TableCell>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>{row.course}</TableCell>
                        <TableCell>{row.pct}%</TableCell>
                        <TableCell>
                          <Badge variant="destructive">{row.shortfall}% below minimum</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
