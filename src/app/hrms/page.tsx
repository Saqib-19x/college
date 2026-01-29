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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { staff as initialStaff, type StaffMember } from "@/lib/data"

export default function HrmsPage() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff)
  const [search, setSearch] = useState("")
  const [deptFilter, setDeptFilter] = useState<string>("all")
  const [addOpen, setAddOpen] = useState(false)
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    department: "Engineering",
    role: "Professor",
    joinDate: new Date().toISOString().split("T")[0],
  })

  const filtered = useMemo(() => {
    return staff.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.empId.toLowerCase().includes(search.toLowerCase()) ||
        s.department.toLowerCase().includes(search.toLowerCase())
      const matchDept = deptFilter === "all" || s.department === deptFilter
      return matchSearch && matchDept
    })
  }, [staff, search, deptFilter])

  const handleAddStaff = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const id = `e-${staff.length + 1}`
    const empId = `EMP${1000 + staff.length + 1}`
    setStaff((prev) => [
      ...prev,
      {
        id,
        empId,
        name: addForm.name,
        department: addForm.department,
        role: addForm.role,
        email: addForm.email,
        joinDate: addForm.joinDate,
        leaveBalance: 18,
        workload: "0 courses",
      },
    ])
    setAddForm({
      name: "",
      email: "",
      department: "Engineering",
      role: "Professor",
      joinDate: new Date().toISOString().split("T")[0],
    })
    setAddOpen(false)
    toast.success("Staff added", { description: `ID: ${empId}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total staff
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{staff.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Faculty
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {staff.filter((s) => s.role.includes("Prof")).length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open positions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">8</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Payroll (month)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">99%</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Staff directory</TabsTrigger>
          <TabsTrigger value="workload">Workload</TabsTrigger>
        </TabsList>
        <TabsContent value="directory" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Faculty & staff</CardTitle>
              <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogTrigger asChild>
                  <Button>Add staff</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add staff</DialogTitle>
                    <DialogDescription>
                      Onboard new faculty or staff. Employee ID and leave balance will be set.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddStaff} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Full name</Label>
                      <Input
                        required
                        placeholder="Dr. Name"
                        value={addForm.name}
                        onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        required
                        placeholder="name@college.edu"
                        value={addForm.email}
                        onChange={(e) => setAddForm((f) => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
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
                        <Label>Role</Label>
                        <Select
                          value={addForm.role}
                          onValueChange={(v) => setAddForm((f) => ({ ...f, role: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {["Professor", "Associate Prof", "Assistant Prof", "Lecturer", "Admin"].map((r) => (
                              <SelectItem key={r} value={r}>{r}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>Join date</Label>
                      <Input
                        type="date"
                        value={addForm.joinDate}
                        onChange={(e) => setAddForm((f) => ({ ...f, joinDate: e.target.value }))}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add staff</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by name, ID, department..."
                searchValue={search}
                onSearchChange={setSearch}
                filterLabel="Department"
                filterValue={deptFilter}
                onFilterChange={setDeptFilter}
                filterOptions={["Engineering", "Humanities", "Business", "Science", "Health"].map((d) => ({
                  value: d,
                  label: d,
                }))}
                onExport={() => toast.success("Export started", { description: "Staff list CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Leave balance</TableHead>
                      <TableHead>Workload</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((s) => (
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
                        <TableCell className="font-mono">{s.empId}</TableCell>
                        <TableCell>{s.department}</TableCell>
                        <TableCell>{s.role}</TableCell>
                        <TableCell>{s.leaveBalance} days</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{s.workload}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="workload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Faculty workload</CardTitle>
              <p className="text-sm text-muted-foreground">
                Balance teaching load across departments. Over/under load alerts.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Faculty</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Courses</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staff.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell className="font-medium">{s.name}</TableCell>
                        <TableCell>{s.department}</TableCell>
                        <TableCell>{s.workload}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              s.workload.startsWith("4")
                                ? "destructive"
                                : s.workload.startsWith("2")
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {s.workload.startsWith("4") ? "Over" : s.workload.startsWith("2") ? "Under" : "Balanced"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info("Balance load", { description: s.name })}
                          >
                            Adjust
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
      </Tabs>
    </div>
  )
}
