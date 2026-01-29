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
import {
  applications as initialApplications,
  type Application,
  type AdmissionStatus,
} from "@/lib/data"

const STATUS_OPTIONS: { value: AdmissionStatus; label: string }[] = [
  { value: "submitted", label: "Submitted" },
  { value: "documents_pending", label: "Documents Pending" },
  { value: "verified", label: "Verified" },
  { value: "merit_listed", label: "Merit Listed" },
  { value: "seat_allocated", label: "Seat Allocated" },
  { value: "fee_paid", label: "Fee Paid" },
  { value: "confirmed", label: "Confirmed" },
  { value: "rejected", label: "Rejected" },
]

function statusVariant(status: AdmissionStatus): "default" | "secondary" | "destructive" | "outline" {
  if (status === "confirmed" || status === "fee_paid") return "default"
  if (status === "rejected") return "destructive"
  if (status === "verified" || status === "merit_listed" || status === "seat_allocated") return "secondary"
  return "outline"
}

export default function AdmissionsPage() {
  const [applications, setApplications] = useState<Application[]>(initialApplications)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)
  const [newAppOpen, setNewAppOpen] = useState(false)
  const [viewOpen, setViewOpen] = useState(false)
  const [newForm, setNewForm] = useState({ name: "", email: "", phone: "", program: "", category: "General" })

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const matchSearch =
        app.applicantName.toLowerCase().includes(search.toLowerCase()) ||
        app.email.toLowerCase().includes(search.toLowerCase()) ||
        app.program.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === "all" || app.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [applications, search, statusFilter])

  const handleVerifyDocs = (app: Application) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === app.id ? { ...a, documentsVerified: true, status: "verified" as AdmissionStatus } : a
      )
    )
    toast.success("Documents verified", { description: `${app.applicantName} - documents marked verified.` })
  }

  const handleAllocateSeat = (app: Application) => {
    if (app.status !== "merit_listed" && app.status !== "verified") {
      toast.error("Cannot allocate", { description: "Application must be merit listed or verified first." })
      return
    }
    setApplications((prev) =>
      prev.map((a) =>
        a.id === app.id ? { ...a, status: "seat_allocated" as AdmissionStatus } : a
      )
    )
    toast.success("Seat allocated", { description: `${app.applicantName} - seat allocated.` })
  }

  const handleReject = (app: Application) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, status: "rejected" as AdmissionStatus } : a))
    )
    toast.success("Application rejected", { description: `${app.applicantName}` })
  }

  const handleNewApplication = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { name, email, phone, program, category } = newForm
    if (!name || !email || !program) return
    const id = `APP-${1000 + applications.length + 1}`
    setApplications((prev) => [
      ...prev,
      {
        id,
        applicantName: name,
        email,
        phone,
        program,
        category: category || "General",
        status: "submitted",
        appliedAt: new Date().toISOString().split("T")[0],
        documentsVerified: false,
      },
    ])
    setNewForm({ name: "", email: "", phone: "", program: "", category: "General" })
    setNewAppOpen(false)
    toast.success("Application submitted", { description: `Ref: ${id}` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Applications received
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{applications.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Verified documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {applications.filter((a) => a.documentsVerified).length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Confirmed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {applications.filter((a) => a.status === "confirmed").length} / 520
            </span>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Applications</CardTitle>
          <Dialog open={newAppOpen} onOpenChange={setNewAppOpen}>
            <DialogTrigger asChild>
              <Button>New application</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>New application</DialogTitle>
                <DialogDescription>
                  Add a new admission application. Applicant will receive a reference number.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleNewApplication} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    required
                    placeholder="Applicant name"
                    value={newForm.name}
                    onChange={(e) => setNewForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={newForm.email}
                    onChange={(e) => setNewForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="+91 98..."
                    value={newForm.phone}
                    onChange={(e) => setNewForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Program</Label>
                  <Select
                    required
                    value={newForm.program}
                    onValueChange={(v) => setNewForm((f) => ({ ...f, program: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      {["B.Tech CSE", "B.Tech ECE", "BBA", "B.Com", "BA", "B.Sc"].map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Category</Label>
                  <Select
                    value={newForm.category}
                    onValueChange={(v) => setNewForm((f) => ({ ...f, category: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {["General", "OBC", "SC", "ST", "EWS"].map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setNewAppOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Submit application</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="space-y-4">
          <DataTableToolbar
            searchPlaceholder="Search by name, email, program..."
            searchValue={search}
            onSearchChange={setSearch}
            filterLabel="Status"
            filterValue={statusFilter}
            onFilterChange={setStatusFilter}
            filterOptions={STATUS_OPTIONS}
            onExport={() => toast.success("Export started", { description: "CSV download will begin." })}
          />
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ref / Applicant</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Documents</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice(0, 15).map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{app.id}</p>
                        <p className="text-sm text-muted-foreground">{app.applicantName}</p>
                      </div>
                    </TableCell>
                    <TableCell>{app.program}</TableCell>
                    <TableCell>{app.category}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(app.status)}>
                        {app.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={app.documentsVerified ? "secondary" : "outline"}>
                        {app.documentsVerified ? "Verified" : "Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            Actions
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => { setSelectedApp(app); setViewOpen(true); }}>
                            View details
                          </DropdownMenuItem>
                          {!app.documentsVerified && (
                            <DropdownMenuItem onClick={() => handleVerifyDocs(app)}>
                              Verify documents
                            </DropdownMenuItem>
                          )}
                          {(app.status === "verified" || app.status === "merit_listed") && (
                            <DropdownMenuItem onClick={() => handleAllocateSeat(app)}>
                              Allocate seat
                            </DropdownMenuItem>
                          )}
                          {app.status !== "rejected" && app.status !== "confirmed" && (
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleReject(app)}
                            >
                              Reject
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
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

      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Application details</DialogTitle>
            <DialogDescription>
              {selectedApp?.id} · {selectedApp?.applicantName}
            </DialogDescription>
          </DialogHeader>
          {selectedApp && (
            <div className="grid gap-2 text-sm">
              <p><span className="text-muted-foreground">Email:</span> {selectedApp.email}</p>
              <p><span className="text-muted-foreground">Phone:</span> {selectedApp.phone}</p>
              <p><span className="text-muted-foreground">Program:</span> {selectedApp.program}</p>
              <p><span className="text-muted-foreground">Category:</span> {selectedApp.category}</p>
              <p><span className="text-muted-foreground">Status:</span>{" "}
                <Badge variant={statusVariant(selectedApp.status)}>{selectedApp.status.replace("_", " ")}</Badge>
              </p>
              <p><span className="text-muted-foreground">Applied:</span> {selectedApp.appliedAt}</p>
              {selectedApp.meritRank != null && (
                <p><span className="text-muted-foreground">Merit rank:</span> {selectedApp.meritRank}</p>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewOpen(false)}>Close</Button>
            {selectedApp && !selectedApp.documentsVerified && (
              <Button onClick={() => { handleVerifyDocs(selectedApp); setViewOpen(false); }}>
                Verify documents
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
