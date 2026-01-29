"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DataTableToolbarProps {
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  filterLabel?: string
  filterValue?: string
  onFilterChange?: (value: string) => void
  filterOptions?: { value: string; label: string }[]
  actions?: React.ReactNode
  exportLabel?: string
  onExport?: () => void
}

export function DataTableToolbar({
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange,
  filterLabel,
  filterValue,
  onFilterChange,
  filterOptions = [],
  actions,
  exportLabel = "Export",
  onExport,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {onSearchChange && (
        <Input
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-9 w-[200px] lg:w-[260px]"
        />
      )}
      {filterOptions.length > 0 && onFilterChange && (
        <Select value={filterValue ?? "all"} onValueChange={onFilterChange}>
          <SelectTrigger className="h-9 w-[160px]">
            <SelectValue placeholder={filterLabel ?? "Filter"} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {filterOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      <div className="ml-auto flex items-center gap-2">
        {onExport && (
          <Button variant="outline" size="sm" onClick={onExport}>
            {exportLabel}
          </Button>
        )}
        {actions}
      </div>
    </div>
  )
}
