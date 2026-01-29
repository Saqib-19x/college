"use client"

import { useMemo, useState } from "react"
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
import { exams as initialExams, type Exam } from "@/lib/data"

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>(initialExams)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [hallTicketOpen, setHallTicketOpen] = useState(false)
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null)

  const filtered = useMemo(() => {
    if (statusFilter === "all") return exams
    return exams.filter((e) => e.status === statusFilter)
  }, [exams, statusFilter])

  const handleGenerateHallTickets = () => {
    toast.success("Hall tickets generated", {
      description: "Bulk download started for all enrolled students.",
    })
    setHallTicketOpen(false)
  }

  const handlePublishResults = (exam: Exam) => {
    setExams((prev) =>
      prev.map((e) =>
        e.id === exam.id ? { ...e, status: "results_published" as const } : e
      )
    )
    toast.success("Results published", { description: `${exam.courseCode} – ${exam.courseName}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Exam sessions (term)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{exams.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {exams.filter((e) => e.status === "completed" || e.status === "results_published").length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Results published
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {exams.filter((e) => e.status === "results_published").length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Hall tickets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">Ready</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedule">
        <TabsList>
          <TabsTrigger value="schedule">Exam schedule</TabsTrigger>
          <TabsTrigger value="marks">Marks entry</TabsTrigger>
        </TabsList>
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
              <CardTitle>Exam schedule</CardTitle>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="results_published">Results published</SelectItem>
                  </SelectContent>
                </Select>
                <Dialog open={hallTicketOpen} onOpenChange={setHallTicketOpen}>
                  <DialogTrigger asChild>
                    <Button>Generate hall tickets</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Generate hall tickets</DialogTitle>
                      <DialogDescription>
                        Generate hall tickets for all enrolled students for the selected exam(s). Download as ZIP.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setHallTicketOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleGenerateHallTickets}>Generate & download</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Slot</TableHead>
                      <TableHead>Hall</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{e.courseCode}</p>
                            <p className="text-sm text-muted-foreground">{e.courseName}</p>
                          </div>
                        </TableCell>
                        <TableCell>{e.date}</TableCell>
                        <TableCell>{e.slot}</TableCell>
                        <TableCell>{e.hall}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              e.status === "results_published"
                                ? "default"
                                : e.status === "completed"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {e.status.replace("_", " ")}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {e.status === "completed" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePublishResults(e)}
                            >
                              Publish results
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="marks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Marks entry & moderation</CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter internal / external marks, run moderation, and calculate grades. Revaluation requests appear here.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Internal entry</TableHead>
                      <TableHead>External entry</TableHead>
                      <TableHead>Moderation</TableHead>
                      <TableHead>Grade calc</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exams.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.courseCode} – {e.courseName}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("Marks entry", { description: "Open marks sheet for " + e.courseCode })}>
                            Enter
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("External", { description: "Upload / enter external marks." })}>
                            Enter
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">Pending</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => toast.success("Grades calculated", { description: e.courseCode })}>
                            Calculate
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" onClick={() => toast.success("Transcript generated", { description: "Download started." })}>
                  Generate transcript
                </Button>
                <Button variant="outline" onClick={() => toast.info("Revaluation", { description: "View revaluation requests." })}>
                  Revaluation requests
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
