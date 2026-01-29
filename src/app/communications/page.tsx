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
import { Textarea } from "@/components/ui/textarea"

const CAMPAIGNS = [
  { id: "cp1", title: "Fee due reminder", channel: "SMS + Email", sent: "2026-01-20", openRate: "64%" },
  { id: "cp2", title: "Exam schedule", channel: "App + Email", sent: "2026-01-18", openRate: "82%" },
  { id: "cp3", title: "Attendance alert", channel: "SMS", sent: "2026-01-15", openRate: "71%" },
]

export default function CommunicationsPage() {
  const [composeOpen, setComposeOpen] = useState(false)
  const [composeForm, setComposeForm] = useState({
    subject: "",
    body: "",
    channel: "email",
    audience: "students",
  })

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setComposeOpen(false)
    setComposeForm({ subject: "", body: "", channel: "email", audience: "students" })
    toast.success("Announcement sent", {
      description: `${composeForm.channel} to ${composeForm.audience}.`,
    })
  }

  const handleEmergencyAlert = () => {
    toast.success("Emergency alert sent", {
      description: "SMS + Email + App to all stakeholders.",
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Messages sent (month)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">28,412</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">64%</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{CAMPAIGNS.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Parent portal (active)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">4,120</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="compose">
        <TabsList>
          <TabsTrigger value="compose">Compose</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>
        <TabsContent value="compose" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Announcements & circulars</CardTitle>
              <div className="flex gap-2">
                <Button variant="destructive" size="sm" onClick={handleEmergencyAlert}>
                  Emergency alert
                </Button>
                <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
                  <DialogTrigger asChild>
                    <Button>Compose</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Compose announcement</DialogTitle>
                      <DialogDescription>
                        Send SMS, Email, or App notification. Select audience (students, parents, faculty, all).
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSend} className="space-y-4">
                      <div className="grid gap-2">
                        <Label>Subject / title</Label>
                        <Input
                          required
                          placeholder="Subject"
                          value={composeForm.subject}
                          onChange={(e) => setComposeForm((f) => ({ ...f, subject: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label>Channel</Label>
                        <Select
                          value={composeForm.channel}
                          onValueChange={(v) => setComposeForm((f) => ({ ...f, channel: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="sms">SMS</SelectItem>
                            <SelectItem value="app">App</SelectItem>
                            <SelectItem value="all">All (SMS + Email + App)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Audience</Label>
                        <Select
                          value={composeForm.audience}
                          onValueChange={(v) => setComposeForm((f) => ({ ...f, audience: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="students">Students</SelectItem>
                            <SelectItem value="parents">Parents</SelectItem>
                            <SelectItem value="faculty">Faculty</SelectItem>
                            <SelectItem value="all">All</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Body</Label>
                        <Textarea
                          required
                          placeholder="Message body..."
                          rows={4}
                          value={composeForm.body}
                          onChange={(e) => setComposeForm((f) => ({ ...f, body: e.target.value }))}
                        />
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setComposeOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit">Send</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Compose announcements, circulars, and notifications. Parent communication portal can be linked.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Campaign history</CardTitle>
              <p className="text-sm text-muted-foreground">
                Past campaigns with open rates and delivery status.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Channel</TableHead>
                      <TableHead>Sent</TableHead>
                      <TableHead>Open rate</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CAMPAIGNS.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.title}</TableCell>
                        <TableCell>{c.channel}</TableCell>
                        <TableCell>{c.sent}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{c.openRate}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast.info("Campaign", { description: c.title })}>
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
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Templates</CardTitle>
              <p className="text-sm text-muted-foreground">
                Reusable templates for fee reminders, exam notices, attendance alerts.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Fee due reminder", "Exam schedule", "Attendance shortage", "Parent meeting", "Holiday notice"].map((t) => (
                  <Badge key={t} variant="outline" className="cursor-pointer" onClick={() => toast.info("Template", { description: t })}>
                    {t}
                  </Badge>
                ))}
              </div>
              <Button variant="outline" className="mt-4" onClick={() => toast.info("New template", { description: "Open editor." })}>
                Add template
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
