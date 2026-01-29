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
import { students } from "@/lib/data"

const SAMPLE_ROOMS = [
  { id: "B1-101", block: "Block A", capacity: 2, occupied: 2, status: "Full" },
  { id: "B1-102", block: "Block A", capacity: 2, occupied: 1, status: "Available" },
  { id: "B2-201", block: "Block B", capacity: 3, occupied: 3, status: "Full" },
]
const SAMPLE_ROUTES = [
  { id: "R1", name: "North Campus", stops: 8, vehicles: 2, riders: 240 },
  { id: "R2", name: "South Loop", stops: 6, vehicles: 1, riders: 180 },
]

export default function HostelTransportPage() {
  const [allocOpen, setAllocOpen] = useState(false)
  const [allocForm, setAllocForm] = useState({ roomId: "", studentId: "" })
  const [registerOpen, setRegisterOpen] = useState(false)
  const [registerForm, setRegisterForm] = useState({ routeId: "", studentId: "" })

  const handleAllocate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setAllocOpen(false)
    setAllocForm({ roomId: "", studentId: "" })
    toast.success("Room allocated", { description: `${allocForm.roomId} assigned.` })
  }

  const handleRegisterTransport = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setRegisterOpen(false)
    setRegisterForm({ routeId: "", studentId: "" })
    toast.success("Registered for transport", { description: "Route added to student." })
  }

  return (
    <div className="flex flex-col gap-6">
      <Tabs defaultValue="hostel">
        <TabsList>
          <TabsTrigger value="hostel">Hostel</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
        </TabsList>
        <TabsContent value="hostel" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Occupancy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">93%</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Waitlisted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">48</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Visitor logs (today)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">112</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Hostel fees (collected)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">₹1.2L</span>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Room allocation</CardTitle>
              <Dialog open={allocOpen} onOpenChange={setAllocOpen}>
                <DialogTrigger asChild>
                  <Button>Allocate room</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Allocate room</DialogTitle>
                    <DialogDescription>
                      Assign a student to an available room. Hostel fees will be linked.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAllocate} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Room</Label>
                      <Select
                        required
                        value={allocForm.roomId}
                        onValueChange={(v) => setAllocForm((f) => ({ ...f, roomId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select room" />
                        </SelectTrigger>
                        <SelectContent>
                          {SAMPLE_ROOMS.filter((r) => r.status === "Available").map((r) => (
                            <SelectItem key={r.id} value={r.id}>{r.id} – {r.block}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Student</Label>
                      <Select
                        required
                        value={allocForm.studentId}
                        onValueChange={(v) => setAllocForm((f) => ({ ...f, studentId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select student" />
                        </SelectTrigger>
                        <SelectContent>
                          {students.slice(0, 8).map((s) => (
                            <SelectItem key={s.id} value={s.id}>{s.studentId} – {s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setAllocOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Allocate</Button>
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
                      <TableHead>Room</TableHead>
                      <TableHead>Block</TableHead>
                      <TableHead>Capacity</TableHead>
                      <TableHead>Occupied</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SAMPLE_ROOMS.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-mono">{r.id}</TableCell>
                        <TableCell>{r.block}</TableCell>
                        <TableCell>{r.capacity}</TableCell>
                        <TableCell>{r.occupied}</TableCell>
                        <TableCell>
                          <Badge variant={r.status === "Full" ? "secondary" : "outline"}>
                            {r.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="transport" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active routes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">{SAMPLE_ROUTES.length}</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Registered riders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">1,204</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Fleet utilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">88%</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Vehicles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-semibold">12</span>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Routes & vehicles</CardTitle>
              <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
                <DialogTrigger asChild>
                  <Button>Register student</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Register for transport</DialogTitle>
                    <DialogDescription>
                      Add a student to a route. Driver & vehicle details are managed in route settings.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleRegisterTransport} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Route</Label>
                      <Select
                        required
                        value={registerForm.routeId}
                        onValueChange={(v) => setRegisterForm((f) => ({ ...f, routeId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select route" />
                        </SelectTrigger>
                        <SelectContent>
                          {SAMPLE_ROUTES.map((r) => (
                            <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Student</Label>
                      <Select
                        required
                        value={registerForm.studentId}
                        onValueChange={(v) => setRegisterForm((f) => ({ ...f, studentId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select student" />
                        </SelectTrigger>
                        <SelectContent>
                          {students.slice(0, 8).map((s) => (
                            <SelectItem key={s.id} value={s.id}>{s.studentId} – {s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setRegisterOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Register</Button>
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
                      <TableHead>Route</TableHead>
                      <TableHead>Stops</TableHead>
                      <TableHead>Vehicles</TableHead>
                      <TableHead>Riders</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SAMPLE_ROUTES.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell>{r.stops}</TableCell>
                        <TableCell>{r.vehicles}</TableCell>
                        <TableCell>{r.riders}</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toast.info("Route details", { description: r.name })}
                          >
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
      </Tabs>
    </div>
  )
}
