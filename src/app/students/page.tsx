"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"

import { DataTableToolbar } from "@/components/data-table-toolbar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { students as initialStudents, type Student } from "@/lib/data"

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    program: "B.Tech CSE",
    semester: "1",
    advisor: "Dr. Lewis",
  })

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.studentId.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase()) ||
        s.program.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === "all" || s.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [students, search, statusFilter])

  const handleGenerateIdCard = (student: Student) => {
    toast.success("ID card generated", {
      description: `${student.studentId} - download started.`,
    })
  }

  const handleAddStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const id = `s-${students.length + 1}`
    const studentId = `STU${2024000 + students.length + 1}`
    setStudents((prev) => [
      ...prev,
      {
        id,
        studentId,
        name: addForm.name,
        email: addForm.email,
        program: addForm.program,
        semester: parseInt(addForm.semester, 10),
        advisor: addForm.advisor,
        status: "active",
        enrolledAt: new Date().toISOString().split("T")[0],
      },
    ])
    setAddForm({ name: "", email: "", program: "B.Tech CSE", semester: "1", advisor: "Dr. Lewis" })
    setAddOpen(false)
    toast.success("Student registered", { description: `ID: ${studentId}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{students.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {students.filter((s) => s.status === "active").length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              On probation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {students.filter((s) => s.status === "probation").length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              ID cards issued
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{students.length}</span>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Student directory</CardTitle>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button>Register student</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Register new student</DialogTitle>
                <DialogDescription>
                  Onboard a student after admission. A unique student ID will be generated.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <div className="grid gap-2">
                  <Label>Full name</Label>
                  <Input
                    required
                    placeholder="Student name"
                    value={addForm.name}
                    onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    required
                    placeholder="student@college.edu"
                    value={addForm.email}
                    onChange={(e) => setAddForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Program</Label>
                  <Select
                    value={addForm.program}
                    onValueChange={(v) => setAddForm((f) => ({ ...f, program: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["B.Tech CSE", "B.Tech ECE", "BBA", "B.Com", "BA", "B.Sc"].map((p) => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Semester</Label>
                  <Select
                    value={addForm.semester}
                    onValueChange={(v) => setAddForm((f) => ({ ...f, semester: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <SelectItem key={n} value={String(n)}>Semester {n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Advisor</Label>
                  <Select
                    value={addForm.advisor}
                    onValueChange={(v) => setAddForm((f) => ({ ...f, advisor: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Dr. Lewis", "Prof. Ortega", "Dr. Malik", "Dr. Kim", "Dr. Singh"].map((a) => (
                        <SelectItem key={a} value={a}>{a}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Register</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="space-y-4">
          <DataTableToolbar
            searchPlaceholder="Search by name, ID, email, program..."
            searchValue={search}
            onSearchChange={setSearch}
            filterLabel="Status"
            filterValue={statusFilter}
            onFilterChange={setStatusFilter}
            filterOptions={[
              { value: "active", label: "Active" },
              { value: "probation", label: "Probation" },
              { value: "graduated", label: "Graduated" },
              { value: "dropped", label: "Dropped" },
            ]}
            onExport={() => toast.success("Export started", { description: "Student list CSV." })}
          />
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Semester</TableHead>
                  <TableHead>Advisor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice(0, 15).map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{s.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{s.name}</p>
                          <p className="text-sm text-muted-foreground">{s.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{s.studentId}</TableCell>
                    <TableCell>{s.program}</TableCell>
                    <TableCell>{s.semester}</TableCell>
                    <TableCell>{s.advisor}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === "active" ? "secondary" : "outline"}>
                        {s.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedStudent(s)
                            setSheetOpen(true)
                          }}
                        >
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleGenerateIdCard(s)}
                        >
                          ID card
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filtered.length > 15 && (
            <p className="text-sm text-muted-foreground">
              Showing 15 of {filtered.length}. Use search/filter to narrow.
            </p>
          )}
        </CardContent>
      </Card>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Student profile</SheetTitle>
            <SheetDescription>
              {selectedStudent?.studentId} · {selectedStudent?.name}
            </SheetDescription>
          </SheetHeader>
          {selectedStudent && (
            <div className="mt-6 space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="size-16">
                  <AvatarFallback className="text-lg">
                    {selectedStudent.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{selectedStudent.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedStudent.email}</p>
                  <Badge variant="secondary" className="mt-1">{selectedStudent.status}</Badge>
                </div>
              </div>
              <dl className="grid gap-2 text-sm">
                <div>
                  <dt className="text-muted-foreground">Student ID</dt>
                  <dd className="font-mono">{selectedStudent.studentId}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Program</dt>
                  <dd>{selectedStudent.program}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Semester</dt>
                  <dd>{selectedStudent.semester}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Advisor</dt>
                  <dd>{selectedStudent.advisor}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Enrolled</dt>
                  <dd>{selectedStudent.enrolledAt}</dd>
                </div>
              </dl>
              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleGenerateIdCard(selectedStudent)}
                >
                  Generate ID card
                </Button>
                <Button variant="secondary" onClick={() => setSheetOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
