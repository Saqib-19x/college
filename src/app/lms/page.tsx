"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"

import { DataTableToolbar } from "@/components/data-table-toolbar"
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { courses } from "@/lib/data"

const SAMPLE_ASSIGNMENTS = [
  { id: "a1", course: "CS101", title: "Assignment 1 – Arrays", due: "2026-02-01", submitted: 28, total: 32 },
  { id: "a2", course: "EC201", title: "Assignment 2 – Signals", due: "2026-02-05", submitted: 30, total: 30 },
  { id: "a3", course: "BBA301", title: "Case study – Marketing", due: "2026-02-10", submitted: 18, total: 20 },
]

export default function LmsPage() {
  const [search, setSearch] = useState("")
  const [addContentOpen, setAddContentOpen] = useState(false)
  const [contentTitle, setContentTitle] = useState("")
  const [contentUrl, setContentUrl] = useState("")

  const filteredCourses = useMemo(() => {
    return courses.filter(
      (c) =>
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleAddContent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setAddContentOpen(false)
    setContentTitle("")
    setContentUrl("")
    toast.success("Content added", { description: contentTitle || "New resource" })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active courses (LMS)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{courses.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Assignments pending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">324</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">78%</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Discussion posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">1,240</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">Course content</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
        </TabsList>
        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Course content</CardTitle>
              <Dialog open={addContentOpen} onOpenChange={setAddContentOpen}>
                <DialogTrigger asChild>
                  <Button>Upload content</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add course content</DialogTitle>
                    <DialogDescription>
                      Add notes, videos, or links. Files can be uploaded separately.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddContent} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Title</Label>
                      <Input
                        required
                        placeholder="e.g. Unit 1 – Introduction"
                        value={contentTitle}
                        onChange={(e) => setContentTitle(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>URL or file link (optional)</Label>
                      <Input
                        placeholder="https://..."
                        value={contentUrl}
                        onChange={(e) => setContentUrl(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAddContentOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add content</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by course code or title..."
                searchValue={search}
                onSearchChange={setSearch}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Resources</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCourses.slice(0, 10).map((c) => (
                      <TableRow key={c.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{c.code}</p>
                            <p className="text-sm text-muted-foreground">{c.title}</p>
                          </div>
                        </TableCell>
                        <TableCell>{c.instructor}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">Notes · Videos · Links</Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info("LMS", { description: `Open ${c.code} content manager` })}
                          >
                            Manage
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Assignments</CardTitle>
              <p className="text-sm text-muted-foreground">
                View submissions, grade, and send feedback. Online quizzes can be created per course.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Due date</TableHead>
                      <TableHead>Submissions</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SAMPLE_ASSIGNMENTS.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell className="font-mono">{a.course}</TableCell>
                        <TableCell className="font-medium">{a.title}</TableCell>
                        <TableCell>{a.due}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{a.submitted} / {a.total}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info("Submissions", { description: `Grade ${a.title}` })}
                          >
                            Grade
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => toast.info("Quiz", { description: "Create online quiz." })}
              >
                Create quiz
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
