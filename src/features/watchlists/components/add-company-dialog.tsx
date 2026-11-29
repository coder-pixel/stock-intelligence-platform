"use client"

import { useMemo, useState, type FormEvent } from "react"
import { Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { formatCurrency } from "@/lib/formatters/market"
import type { Stock } from "@/types/domain"
import { matchesStockQuery } from "@/services"

interface AddCompanyDialogProps {
  stocks: Stock[]
  existingIds: string[]
  onAdd: (stockId: string) => void
}

export function AddCompanyDialog({ stocks, existingIds, onAdd }: AddCompanyDialogProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const candidates = useMemo(() => {
    const term = query.trim().toLowerCase()
    return stocks.filter((stock) => !existingIds.includes(stock.id) && matchesStockQuery(stock, term)).slice(0, 8)
  }, [existingIds, query, stocks])

  function handleAdd(stockId: string) {
    onAdd(stockId)
    setQuery("")
    setOpen(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (candidates[0]) handleAdd(candidates[0].id)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button size="sm" onClick={() => setOpen(true)}><Plus data-icon="inline-start" aria-hidden="true" />Add company</Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a company</DialogTitle>
          <DialogDescription>Choose a company from the illustrative sample directory.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <FieldGroup className="gap-2">
            <Field>
              <FieldLabel htmlFor="add-company-search" className="sr-only">Search sample companies</FieldLabel>
              <div className="relative">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input id="add-company-search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
                  if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
                }} placeholder="Search name, symbol or sector" className="pl-9" />
              </div>
            </Field>
          </FieldGroup>
          <div className="max-h-72 overflow-y-auto" role="list" aria-label="Companies available to add">
            {candidates.map((stock) => (
              <button key={stock.id} type="button" onClick={() => handleAdd(stock.id)} className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-semibold text-muted-foreground">{stock.symbol.slice(0, 2)}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-foreground">{stock.name}</span><span className="block text-[10px] text-muted-foreground">{stock.symbol} · {stock.sector}</span></span>
                <span className="text-[11px] tabular-nums text-muted-foreground">{formatCurrency(stock.price)}</span>
              </button>
            ))}
            {candidates.length === 0 && <p className="py-8 text-center text-xs text-muted-foreground">{query ? "No matching companies available." : "Every sample company is already in this list."}</p>}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
