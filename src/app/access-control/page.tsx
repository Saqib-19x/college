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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const ROLES = [
  { id: "admin", name: "Admin", users: 4, description: "Full system access" },
  { id: "faculty", name: "Faculty", users: 214, description: "Academic, attendance, LMS" },
  { id: "student", name: "Student", users: 5214, description: "Profile, courses, fees, LMS" },
  { id: "parent", name: "Parent", users: 4800, description: "View child progress, fees" },
  { id: "finance", name: "Finance team", users: 8, description: "Fees, receipts, reports" },
  { id: "hr", name: "HR team", users: 6, description: "HRMS, payroll, leave" },
  { id: "librarian", name: "Librarian", users: 5, description: "Library catalog, issue/return" },
]

const PERMISSIONS = [
  { module: "Admissions", admin: true, faculty: false, student: false, finance: true, hr: false, librarian: false },
  { module: "Students", admin: true, faculty: true, student: false, finance: false, hr: false, librarian: false },
  { module: "Academics", admin: true, faculty: true, student: true, finance: false, hr: false, librarian: false },
  { module: "Attendance", admin: true, faculty: true, student: true, finance: false, hr: false, librarian: false },
  { module: "Exams", admin: true, faculty: true, student: true, finance: false, hr: false, librarian: false },
  { module: "LMS", admin: true, faculty: true, student: true, finance: false, hr: false, librarian: false },
  { module: "Finance", admin: true, faculty: false, student: true, finance: true, hr: false, librarian: false },
  { module: "HRMS", admin: true, faculty: false, student: false, finance: false, hr: true, librarian: false },
  { module: "Library", admin: true, faculty: true, student: true, finance: false, hr: false, librarian: true },
]

export default function AccessControlPage() {
  const [addUserOpen, setAddUserOpen] = useState(false)
  const [newUser, setNewUser] = useState({ email: "", role: "student", name: "" })

  const handleAddUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setAddUserOpen(false)
    setNewUser({ email: "", role: "student", name: "" })
    toast.success("User added", { description: `${newUser.email} – ${newUser.role}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active roles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{ROLES.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Policies enforced
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">42</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Access reviews due
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">3</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">10,251</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="roles">
        <TabsList>
          <TabsTrigger value="roles">User roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions matrix</TabsTrigger>
        </TabsList>
        <TabsContent value="roles" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>User roles & access control</CardTitle>
              <Dialog open={addUserOpen} onOpenChange={setAddUserOpen}>
                <DialogTrigger asChild>
                  <Button>Add user</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add user</DialogTitle>
                    <DialogDescription>
                      Create a user and assign a role. Role-based permissions will apply.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddUser} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Name</Label>
                      <Input
                        required
                        placeholder="Full name"
                        value={newUser.name}
                        onChange={(e) => setNewUser((f) => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        required
                        placeholder="user@college.edu"
                        value={newUser.email}
                        onChange={(e) => setNewUser((f) => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Role</Label>
                      <Select
                        value={newUser.role}
                        onValueChange={(v) => setNewUser((f) => ({ ...f, role: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ROLES.map((r) => (
                            <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAddUserOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add user</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Role</TableHead>
                      <TableHead>Users</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ROLES.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell>{r.users}</TableCell>
                        <TableCell className="text-muted-foreground">{r.description}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("Edit role", { description: r.name })}>
                            Edit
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
        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Permissions matrix</CardTitle>
              <p className="text-sm text-muted-foreground">
                Role-based permissions per module. Data security and audit trails enforced.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Module</TableHead>
                      <TableHead>Admin</TableHead>
                      <TableHead>Faculty</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Finance</TableHead>
                      <TableHead>HR</TableHead>
                      <TableHead>Librarian</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PERMISSIONS.map((p) => (
                      <TableRow key={p.module}>
                        <TableCell className="font-medium">{p.module}</TableCell>
                        <TableCell>{p.admin ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                        <TableCell>{p.faculty ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                        <TableCell>{p.student ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                        <TableCell>{p.finance ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                        <TableCell>{p.hr ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                        <TableCell>{p.librarian ? <Badge variant="default">Yes</Badge> : <Badge variant="secondary">No</Badge>}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button variant="outline" className="mt-4" onClick={() => toast.info("Edit permissions", { description: "Open matrix editor." })}>
                Edit permissions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
