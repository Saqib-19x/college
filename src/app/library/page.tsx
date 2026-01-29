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
import { books, libraryTransactions as initialTxns, students } from "@/lib/data"

export default function LibraryPage() {
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [txns, setTxns] = useState(initialTxns)
  const [issueOpen, setIssueOpen] = useState(false)
  const [issueForm, setIssueForm] = useState({ bookId: "", borrowerId: "" })

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const matchSearch =
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase()) ||
        b.isbn.includes(search)
      const matchCat = categoryFilter === "all" || b.category === categoryFilter
      return matchSearch && matchCat
    })
  }, [search, categoryFilter])

  const handleIssue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const book = books.find((b) => b.id === issueForm.bookId)
    const borrower = students.find((s) => s.id === issueForm.borrowerId)
    if (!book || !borrower) return
    const due = new Date()
    due.setDate(due.getDate() + 14)
    setTxns((prev) => [
      ...prev,
      {
        id: `lt-${txns.length + 1}`,
        bookTitle: book.title,
        borrowerId: borrower.studentId,
        borrowerName: borrower.name,
        issuedAt: new Date().toISOString().split("T")[0],
        dueDate: due.toISOString().split("T")[0],
      },
    ])
    setIssueForm({ bookId: "", borrowerId: "" })
    setIssueOpen(false)
    toast.success("Book issued", { description: `${book.title} → ${borrower.name}` })
  }

  const handleReturn = (txnId: string) => {
    setTxns((prev) =>
      prev.map((t) =>
        t.id === txnId ? { ...t, returnedAt: new Date().toISOString().split("T")[0], fine: 0 } : t
      )
    )
    toast.success("Book returned", { description: `Transaction ${txnId}` })
  }

  const overdueCount = txns.filter((t) => !t.returnedAt && new Date(t.dueDate) < new Date()).length

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active titles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{books.length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Loans today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{txns.filter((t) => !t.returnedAt).length}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overdue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{overdueCount}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Fines collected (month)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">₹2,450</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="catalog">
        <TabsList>
          <TabsTrigger value="catalog">Catalog</TabsTrigger>
          <TabsTrigger value="transactions">Issue / return</TabsTrigger>
        </TabsList>
        <TabsContent value="catalog" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Book & digital resource catalog</CardTitle>
              <p className="text-sm text-muted-foreground">
                Search by title, author, ISBN. E-library links can be attached.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <DataTableToolbar
                searchPlaceholder="Search by title, author, ISBN..."
                searchValue={search}
                onSearchChange={setSearch}
                filterLabel="Category"
                filterValue={categoryFilter}
                onFilterChange={setCategoryFilter}
                filterOptions={[{ value: "CS", label: "CS" }, { value: "ECE", label: "ECE" }, { value: "Business", label: "Business" }]}
                onExport={() => toast.success("Export started", { description: "Catalog CSV." })}
              />
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>ISBN</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Location</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBooks.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell className="font-medium">{b.title}</TableCell>
                        <TableCell>{b.author}</TableCell>
                        <TableCell className="font-mono text-sm">{b.isbn}</TableCell>
                        <TableCell>{b.category}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{b.available} / {b.copies}</Badge>
                        </TableCell>
                        <TableCell>{b.location}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Issue / return</CardTitle>
              <Dialog open={issueOpen} onOpenChange={setIssueOpen}>
                <DialogTrigger asChild>
                  <Button>Issue book</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Issue book</DialogTitle>
                    <DialogDescription>
                      Select book and borrower. Due date will be set to 14 days.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleIssue} className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Book</Label>
                      <Select
                        required
                        value={issueForm.bookId}
                        onValueChange={(v) => setIssueForm((f) => ({ ...f, bookId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select book" />
                        </SelectTrigger>
                        <SelectContent>
                          {books.filter((b) => b.available > 0).map((b) => (
                            <SelectItem key={b.id} value={b.id}>{b.title} – {b.author}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Borrower (student)</Label>
                      <Select
                        required
                        value={issueForm.borrowerId}
                        onValueChange={(v) => setIssueForm((f) => ({ ...f, borrowerId: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select student" />
                        </SelectTrigger>
                        <SelectContent>
                          {students.slice(0, 10).map((s) => (
                            <SelectItem key={s.id} value={s.id}>{s.studentId} – {s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIssueOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Issue</Button>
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
                      <TableHead>Book</TableHead>
                      <TableHead>Borrower</TableHead>
                      <TableHead>Issued</TableHead>
                      <TableHead>Due</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {txns.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.bookTitle}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-mono text-sm">{t.borrowerId}</p>
                            <p className="text-sm text-muted-foreground">{t.borrowerName}</p>
                          </div>
                        </TableCell>
                        <TableCell>{t.issuedAt}</TableCell>
                        <TableCell>{t.dueDate}</TableCell>
                        <TableCell>
                          {t.returnedAt ? (
                            <Badge variant="secondary">Returned</Badge>
                          ) : new Date(t.dueDate) < new Date() ? (
                            <Badge variant="destructive">Overdue</Badge>
                          ) : (
                            <Badge variant="outline">Active</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {!t.returnedAt && (
                            <Button variant="outline" size="sm" onClick={() => handleReturn(t.id)}>
                              Return
                            </Button>
                          )}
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
