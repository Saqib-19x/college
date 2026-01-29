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

const ALUMNI = [
  { id: "a1", name: "Priya Sharma", batch: "2018", program: "B.Tech CSE", company: "TechCorp", role: "Senior SDE" },
  { id: "a2", name: "Arun Kumar", batch: "2019", program: "BBA", company: "FinanceHub", role: "Analyst" },
  { id: "a3", name: "Neha Singh", batch: "2017", program: "B.Tech ECE", company: "RetailMax", role: "Product Manager" },
]
const EVENTS = [
  { id: "e1", title: "Alumni meet 2026", date: "2026-03-15", registrations: 120 },
  { id: "e2", title: "Career talk – Tech", date: "2026-02-20", registrations: 85 },
]

export default function AlumniPage() {
  const [search, setSearch] = useState("")
  const [donateOpen, setDonateOpen] = useState(false)
  const [donateAmount, setDonateAmount] = useState("")
  const [donorName, setDonorName] = useState("")

  const filteredAlumni = useMemo(() => {
    return ALUMNI.filter(
      (a) =>
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.batch.includes(search) ||
        a.company.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleDonate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDonateOpen(false)
    setDonateAmount("")
    setDonorName("")
    toast.success("Donation recorded", { description: `Thank you, ${donorName || "donor"}.` })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active alumni
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">18,420</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Events (planned)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{EVENTS.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Donations (YTD)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">$214k</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Networking (month)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">340</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Alumni directory</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="donations">Donations</TabsTrigger>
        </TabsList>
        <TabsContent value="directory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alumni database</CardTitle>
              <p className="text-sm text-muted-foreground">
                Search by name, batch, company. Career tracking and networking.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by name, batch, company..."
                searchValue={search}
                onSearchChange={setSearch}
                onExport={() => toast.success("Export started", { description: "Alumni list CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead>Program</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAlumni.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell className="font-medium">{a.name}</TableCell>
                        <TableCell>{a.batch}</TableCell>
                        <TableCell>{a.program}</TableCell>
                        <TableCell>{a.company}</TableCell>
                        <TableCell>{a.role}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("Profile", { description: a.name })}>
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
        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Networking & events</CardTitle>
              <Button onClick={() => toast.info("Create event", { description: "Open form." })}>
                Create event
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Registrations</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {EVENTS.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="font-medium">{e.title}</TableCell>
                        <TableCell>{e.date}</TableCell>
                        <TableCell>{e.registrations}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("Event", { description: e.title })}>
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
        <TabsContent value="donations" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Donations & contributions</CardTitle>
              <Dialog open={donateOpen} onOpenChange={setDonateOpen}>
                <DialogTrigger asChild>
                  <Button>Record donation</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Record donation</DialogTitle>
                    <DialogDescription>
                      Record a donation from an alumnus or supporter. Receipt can be generated.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleDonate} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Donor name</Label>
                      <Input
                        required
                        placeholder="Name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Amount</Label>
                      <Input
                        required
                        type="number"
                        placeholder="Amount"
                        value={donateAmount}
                        onChange={(e) => setDonateAmount(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setDonateOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Record</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Recent contributions. Generate receipts and thank-you letters.
              </p>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Donor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { donor: "Anonymous", amount: "$5,000", date: "2026-01-20" },
                      { donor: "Priya Sharma", amount: "$2,000", date: "2026-01-15" },
                    ].map((row, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{row.donor}</TableCell>
                        <TableCell>{row.amount}</TableCell>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.success("Receipt", { description: "Generated." })}>
                            Receipt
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
