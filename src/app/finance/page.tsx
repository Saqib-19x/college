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
import { feeRecords as initialFees, type FeeRecord } from "@/lib/data"

export default function FinancePage() {
  const [fees, setFees] = useState<FeeRecord[]>(initialFees)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [payOpen, setPayOpen] = useState(false)
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null)
  const [paymentRef, setPaymentRef] = useState("")

  const filtered = useMemo(() => {
    return fees.filter((f) => {
      const matchSearch =
        f.studentName.toLowerCase().includes(search.toLowerCase()) ||
        f.studentId.toLowerCase().includes(search.toLowerCase()) ||
        f.type.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === "all" || f.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [fees, search, statusFilter])

  const totalOutstanding = fees
    .filter((f) => f.status === "pending" || f.status === "overdue")
    .reduce((acc, f) => acc + f.amount, 0)
  const totalCollected = fees
    .filter((f) => f.status === "paid")
    .reduce((acc, f) => acc + f.amount, 0)

  const handleRecordPayment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!selectedFee) return
    setFees((prev) =>
      prev.map((f) =>
        f.id === selectedFee.id
          ? { ...f, status: "paid" as const, paidAt: new Date().toISOString().split("T")[0] }
          : f
      )
    )
    setPayOpen(false)
    setSelectedFee(null)
    setPaymentRef("")
    toast.success("Payment recorded", {
      description: `${selectedFee.studentName} – ₹${selectedFee.amount.toLocaleString()}. Ref: ${paymentRef || "N/A"}`,
    })
  }

  const handleGenerateReceipt = (fee: FeeRecord) => {
    toast.success("Receipt generated", {
      description: `${fee.studentId} – ${fee.type}. Download started.`,
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Collected this month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              ₹{totalCollected.toLocaleString()}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Outstanding dues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              ₹{totalOutstanding.toLocaleString()}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Scholarships (term)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">212</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overdue count
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {fees.filter((f) => f.status === "overdue").length}
            </span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dues">
        <TabsList>
          <TabsTrigger value="dues">Fee dues & payments</TabsTrigger>
          <TabsTrigger value="structure">Fee structure</TabsTrigger>
        </TabsList>
        <TabsContent value="dues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee records</CardTitle>
              <p className="text-sm text-muted-foreground">
                Record payments, generate receipts, and track outstanding dues.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by student, ID, type..."
                searchValue={search}
                onSearchChange={setSearch}
                filterLabel="Status"
                filterValue={statusFilter}
                onFilterChange={setStatusFilter}
                filterOptions={[
                  { value: "pending", label: "Pending" },
                  { value: "paid", label: "Paid" },
                  { value: "overdue", label: "Overdue" },
                  { value: "waived", label: "Waived" },
                ]}
                onExport={() => toast.success("Export started", { description: "Fee report CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Due date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[140px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((f) => (
                      <TableRow key={f.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{f.studentName}</p>
                            <p className="text-sm text-muted-foreground font-mono">{f.studentId}</p>
                          </div>
                        </TableCell>
                        <TableCell>{f.type}</TableCell>
                        <TableCell>₹{f.amount.toLocaleString()}</TableCell>
                        <TableCell>{f.dueDate}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              f.status === "paid"
                                ? "secondary"
                                : f.status === "overdue"
                                  ? "destructive"
                                  : "outline"
                            }
                          >
                            {f.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {f.status !== "paid" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedFee(f)
                                  setPayOpen(true)
                                }}
                              >
                                Record payment
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleGenerateReceipt(f)}
                            >
                              Receipt
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="structure" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee structure (sample)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Define program-wise fee heads and amounts. Installment plans can be configured.
              </p>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Program</TableHead>
                      <TableHead>Head</TableHead>
                      <TableHead>Amount (₹)</TableHead>
                      <TableHead>Installments</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { program: "B.Tech CSE", head: "Tuition", amount: 45000, installments: "3" },
                      { program: "B.Tech CSE", head: "Lab", amount: 5000, installments: "1" },
                      { program: "BBA", head: "Tuition", amount: 38000, installments: "3" },
                      { program: "B.Com", head: "Tuition", amount: 32000, installments: "3" },
                    ].map((row, i) => (
                      <TableRow key={i}>
                        <TableCell>{row.program}</TableCell>
                        <TableCell>{row.head}</TableCell>
                        <TableCell>{row.amount.toLocaleString()}</TableCell>
                        <TableCell>{row.installments}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => toast.info("Fee structure", { description: "Edit in settings." })}
              >
                Edit fee structure
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={payOpen} onOpenChange={setPayOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record payment</DialogTitle>
            <DialogDescription>
              {selectedFee?.studentName} – {selectedFee?.type} – ₹{selectedFee?.amount?.toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRecordPayment} className="space-y-4">
            <div className="grid gap-2">
              <Label>Payment reference (optional)</Label>
              <Input
                placeholder="TXN / UTR number"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setPayOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Confirm payment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
