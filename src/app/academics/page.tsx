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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { courses as initialCourses, staff, type Course } from "@/lib/data"

export default function AcademicsPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [search, setSearch] = useState("")
  const [deptFilter, setDeptFilter] = useState<string>("all")
  const [addOpen, setAddOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [addForm, setAddForm] = useState({
    code: "",
    title: "",
    department: "Engineering",
    credits: "3",
    instructor: "",
    capacity: "30",
    schedule: "Mon 9-10, Wed 9-10",
  })

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchSearch =
        c.code.toLowerCase().includes(search.toLowerCase()) ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.instructor.toLowerCase().includes(search.toLowerCase())
      const matchDept = deptFilter === "all" || c.department === deptFilter
      return matchSearch && matchDept
    })
  }, [courses, search, deptFilter])

  const handleAddCourse = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { code, title, department, credits, instructor, capacity, schedule } = addForm
    const id = `c-${courses.length + 1}`
    setCourses((prev) => [
      ...prev,
      {
        id,
        code,
        title,
        department,
        credits: parseInt(credits, 10),
        instructor: instructor || staff[0].name,
        capacity: parseInt(capacity, 10),
        enrolled: 0,
        schedule,
      },
    ])
    setAddForm({
      code: "",
      title: "",
      department: "Engineering",
      credits: "3",
      instructor: "",
      capacity: "30",
      schedule: "Mon 9-10, Wed 9-10",
    })
    setAddOpen(false)
    toast.success("Course added", { description: `${code} – ${title}` })
  }

  const handleAssignFaculty = (courseId: string, instructor: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, instructor } : c))
    )
    setAssignOpen(false)
    setSelectedCourse(null)
    toast.success("Faculty assigned", { description: `${courseId} → ${instructor}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Programs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">28</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Courses this term
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{courses.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Faculty assigned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{staff.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total enrollment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {courses.reduce((acc, c) => acc + c.enrolled, 0)}
            </span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="timetable">Timetable</TabsTrigger>
        </TabsList>
        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Course catalog</CardTitle>
              <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogTrigger asChild>
                  <Button>Add course</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add course</DialogTitle>
                    <DialogDescription>
                      Create a new course and assign instructor. Schedule can be updated later.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddCourse} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>Code</Label>
                        <Input
                          required
                          placeholder="CS101"
                          value={addForm.code}
                          onChange={(e) => setAddForm((f) => ({ ...f, code: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label>Credits</Label>
                        <Select
                          value={addForm.credits}
                          onValueChange={(v) => setAddForm((f) => ({ ...f, credits: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[2, 3, 4].map((n) => (
                              <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>Title</Label>
                      <Input
                        required
                        placeholder="Data Structures"
                        value={addForm.title}
                        onChange={(e) => setAddForm((f) => ({ ...f, title: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Department</Label>
                      <Select
                        value={addForm.department}
                        onValueChange={(v) => setAddForm((f) => ({ ...f, department: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["Engineering", "Humanities", "Business", "Science", "Health"].map((d) => (
                            <SelectItem key={d} value={d}>{d}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Instructor</Label>
                      <Select
                        value={addForm.instructor}
                        onValueChange={(v) => setAddForm((f) => ({ ...f, instructor: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select faculty" />
                        </SelectTrigger>
                        <SelectContent>
                          {staff.map((s) => (
                            <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Capacity</Label>
                      <Input
                        type="number"
                        min={1}
                        value={addForm.capacity}
                        onChange={(e) => setAddForm((f) => ({ ...f, capacity: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Schedule</Label>
                      <Input
                        placeholder="Mon 9-10, Wed 9-10"
                        value={addForm.schedule}
                        onChange={(e) => setAddForm((f) => ({ ...f, schedule: e.target.value }))}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add course</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by code, title, instructor..."
                searchValue={search}
                onSearchChange={setSearch}
                filterLabel="Department"
                filterValue={deptFilter}
                onFilterChange={setDeptFilter}
                filterOptions={["Engineering", "Humanities", "Business", "Science", "Health"].map((d) => ({
                  value: d,
                  label: d,
                }))}
                onExport={() => toast.success("Export started", { description: "Course list CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead>Enrollment</TableHead>
                      <TableHead>Schedule</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.slice(0, 12).map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-mono">{c.code}</TableCell>
                        <TableCell className="font-medium">{c.title}</TableCell>
                        <TableCell>{c.department}</TableCell>
                        <TableCell>{c.credits}</TableCell>
                        <TableCell>{c.instructor}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{c.enrolled} / {c.capacity}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{c.schedule}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">Actions</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedCourse(c)
                                  setAssignOpen(true)
                                }}
                              >
                                Assign / change instructor
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="timetable" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sample timetable (Mon–Fri)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Slot view for current term. Export to PDF available.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[80px]">Time</TableHead>
                      <TableHead>Mon</TableHead>
                      <TableHead>Tue</TableHead>
                      <TableHead>Wed</TableHead>
                      <TableHead>Thu</TableHead>
                      <TableHead>Fri</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {["9:00–10:00", "10:00–11:00", "11:00–12:00", "2:00–3:00", "3:00–4:00"].map((time, i) => (
                      <TableRow key={time}>
                        <TableCell className="font-medium">{time}</TableCell>
                        {[0, 1, 2, 3, 4].map((d) => (
                          <TableCell key={d}>
                            {courses[(i * 5 + d) % courses.length] && (
                              <div className="rounded border bg-muted/50 p-2 text-sm">
                                <p className="font-medium">{courses[(i * 5 + d) % courses.length].code}</p>
                                <p className="text-muted-foreground">{courses[(i * 5 + d) % courses.length].instructor}</p>
                              </div>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => toast.success("Timetable exported", { description: "PDF download started." })}
              >
                Export timetable (PDF)
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign instructor</DialogTitle>
            <DialogDescription>
              {selectedCourse?.code} – {selectedCourse?.title}. Current: {selectedCourse?.instructor}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2 py-4">
            {staff.map((s) => (
              <Button
                key={s.id}
                variant="outline"
                className="justify-start"
                onClick={() => selectedCourse && handleAssignFaculty(selectedCourse.id, s.name)}
              >
                {s.name} · {s.department}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
