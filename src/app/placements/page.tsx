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

const COMPANIES = [
  { id: "c1", name: "TechCorp", sector: "IT", roles: 12, offers: 28 },
  { id: "c2", name: "FinanceHub", sector: "Finance", roles: 5, offers: 14 },
  { id: "c3", name: "RetailMax", sector: "Retail", roles: 8, offers: 22 },
]
const DRIVES = [
  { id: "d1", company: "TechCorp", date: "2026-02-15", roles: "SDE, QA", status: "Scheduled" },
  { id: "d2", company: "FinanceHub", date: "2026-02-18", roles: "Analyst", status: "Scheduled" },
]
const OFFERS = [
  { id: "o1", student: "Maya Patel", company: "TechCorp", role: "SDE", package: "12 LPA", status: "Accepted" },
  { id: "o2", student: "Jonas Reeve", company: "TechCorp", role: "QA", package: "8 LPA", status: "Pending" },
]

export default function PlacementsPage() {
  const [search, setSearch] = useState("")
  const [addCompanyOpen, setAddCompanyOpen] = useState(false)
  const [companyName, setCompanyName] = useState("")
  const [companySector, setCompanySector] = useState("IT")

  const filteredCompanies = useMemo(() => {
    return COMPANIES.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.sector.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleAddCompany = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setAddCompanyOpen(false)
    setCompanyName("")
    setCompanySector("IT")
    toast.success("Company added", { description: companyName })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Students eligible
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">1,420</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Companies engaged
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{COMPANIES.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Offers (term)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">612</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Placement rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">78%</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="companies">
        <TabsList>
          <TabsTrigger value="companies">Company database</TabsTrigger>
          <TabsTrigger value="drives">Placement drives</TabsTrigger>
          <TabsTrigger value="offers">Offers</TabsTrigger>
        </TabsList>
        <TabsContent value="companies" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Companies</CardTitle>
              <Dialog open={addCompanyOpen} onOpenChange={setAddCompanyOpen}>
                <DialogTrigger asChild>
                  <Button>Add company</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add company</DialogTitle>
                    <DialogDescription>
                      Add a company to the placement database. Contact and roles can be added later.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddCompany} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Company name</Label>
                      <Input
                        required
                        placeholder="Company name"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Sector</Label>
                      <Input
                        placeholder="IT, Finance, etc."
                        value={companySector}
                        onChange={(e) => setCompanySector(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAddCompanyOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search companies..."
                searchValue={search}
                onSearchChange={setSearch}
                onExport={() => toast.success("Export started", { description: "Companies CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Sector</TableHead>
                      <TableHead>Roles (open)</TableHead>
                      <TableHead>Offers (term)</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCompanies.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell>{c.sector}</TableCell>
                        <TableCell>{c.roles}</TableCell>
                        <TableCell>{c.offers}</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info("Company", { description: c.name })}
                          >
                            View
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
        <TabsContent value="drives" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Placement drives</CardTitle>
              <Button onClick={() => toast.info("Schedule drive", { description: "Open scheduler." })}>
                Schedule drive
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Roles</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {DRIVES.map((d) => (
                      <TableRow key={d.id}>
                        <TableCell className="font-medium">{d.company}</TableCell>
                        <TableCell>{d.date}</TableCell>
                        <TableCell>{d.roles}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{d.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.success("Hall ticket", { description: "Generated for " + d.company })}>
                            Hall ticket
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
        <TabsContent value="offers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Offer letters & statistics</CardTitle>
              <p className="text-sm text-muted-foreground">
                Track offers, accept/reject, and generate offer letters. Statistics for reports.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {OFFERS.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell className="font-medium">{o.student}</TableCell>
                        <TableCell>{o.company}</TableCell>
                        <TableCell>{o.role}</TableCell>
                        <TableCell>{o.package}</TableCell>
                        <TableCell>
                          <Badge variant={o.status === "Accepted" ? "default" : "secondary"}>
                            {o.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.success("Offer letter", { description: "Download started." })}>
                            Letter
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button variant="outline" className="mt-4" onClick={() => toast.success("Report generated", { description: "Placement statistics PDF." })}>
                Generate statistics report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
