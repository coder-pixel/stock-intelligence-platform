"use client"

import { useMemo, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ListFilter, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddCompanyDialog } from "@/features/watchlists/components/add-company-dialog"
import { CreateWatchlistDialog } from "@/features/watchlists/components/create-watchlist-dialog"
import { WatchlistCompanyTable } from "@/features/watchlists/components/watchlist-company-table"
import { useWatchlistStore } from "@/stores/watchlist-store"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { EmptyState } from "@/components/layout/empty-state"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import type { IntelligenceItem, Stock, Watchlist } from "@/types/domain"

interface WatchlistWorkspaceProps {
  initialWatchlists: Watchlist[]
  stocks: Stock[]
  intelligence: IntelligenceItem[]
  selectedListId?: string
}

export function WatchlistWorkspace({ initialWatchlists, stocks, intelligence, selectedListId }: WatchlistWorkspaceProps) {
  const router = useRouter()
  const storedWatchlists = useWatchlistStore((state) => state.watchlists)
  const hasHydrated = useWatchlistStore((state) => state.hasHydrated)
  const renameWatchlist = useWatchlistStore((state) => state.renameWatchlist)
  const moveWatchlist = useWatchlistStore((state) => state.moveWatchlist)
  const deleteWatchlist = useWatchlistStore((state) => state.deleteWatchlist)
  const addStock = useWatchlistStore((state) => state.addStock)
  const removeStock = useWatchlistStore((state) => state.removeStock)
  const watchlists = hasHydrated ? storedWatchlists : initialWatchlists
  const [activeId, setActiveId] = useState(selectedListId ?? watchlists[0]?.id ?? "")
  const [renaming, setRenaming] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [nextName, setNextName] = useState("")

  const activeIdExists = watchlists.some((watchlist) => watchlist.id === activeId)
  const resolvedActiveId = hasHydrated && !activeIdExists ? watchlists[0]?.id ?? "" : activeId
  const selected = watchlists.find((watchlist) => watchlist.id === resolvedActiveId) ?? null
  const activeIndex = watchlists.findIndex((watchlist) => watchlist.id === resolvedActiveId)
  const members = useMemo(() => {
    if (!selected) return []
    return selected.stockIds.map((id) => stocks.find((stock) => stock.id === id)).filter((stock): stock is Stock => Boolean(stock))
  }, [selected, stocks])
  const listIntelligence = useMemo(() => {
    if (!selected) return []
    return intelligence.filter((item) => item.companyIds.some((companyId) => selected.stockIds.includes(companyId)))
  }, [intelligence, selected])

  function selectList(id: string) {
    setActiveId(id)
    router.replace(`/watchlists?list=${encodeURIComponent(id)}`, { scroll: false })
  }

  function selectCreatedList(id: string) {
    setActiveId(id)
    router.replace(`/watchlists?list=${encodeURIComponent(id)}`, { scroll: false })
  }

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected || !nextName.trim()) return
    renameWatchlist(selected.id, nextName)
    setRenaming(false)
  }

  function removeSelected() {
    if (!selected) return
    deleteWatchlist(selected.id)
    setConfirmDelete(false)
    const fallback = watchlists.find((watchlist) => watchlist.id !== selected.id)
    setActiveId(fallback?.id ?? "")
    router.replace(fallback ? `/watchlists?list=${encodeURIComponent(fallback.id)}` : "/watchlists", { scroll: false })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Organize your coverage</p>
          <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">My watchlists</h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">Build focused company lists, then add or remove companies as your research evolves.</p>
        </div>
        <CreateWatchlistDialog onCreated={selectCreatedList} />
      </div>

      <IllustrativeAlert title="Sample data, saved in this browser">Sample prices are illustrative, not live. Your watchlist edits are saved locally in this browser.</IllustrativeAlert>

      {watchlists.length > 0 && (
        <ToggleGroup aria-label="Select a watchlist" value={activeId ? [activeId] : []} onValueChange={(value) => { if (value[0]) selectList(value[0]) }} variant="outline" size="sm" className="flex-wrap">
          {watchlists.map((watchlist) => (
            <ToggleGroupItem key={watchlist.id} value={watchlist.id} className="gap-2">
              {watchlist.name}<span className="text-[10px] tabular-nums text-muted-foreground">{watchlist.stockIds.length}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      {selected ? (
        <>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-lg font-semibold tracking-tight text-foreground">{selected.name}</h2>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Manage ${selected.name}`} />}><MoreHorizontal aria-hidden="true" /></DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem disabled={activeIndex <= 0} onClick={() => moveWatchlist(selected.id, "up")}>Move up</DropdownMenuItem>
                    <DropdownMenuItem disabled={activeIndex < 0 || activeIndex === watchlists.length - 1} onClick={() => moveWatchlist(selected.id, "down")}>Move down</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => { setNextName(selected.name); setRenaming(true) }}><Pencil aria-hidden="true" />Rename list</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onClick={() => setConfirmDelete(true)}><Trash2 aria-hidden="true" />Delete list</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{selected.description} · {members.length} {members.length === 1 ? "company" : "companies"}</p>
            </div>
            <AddCompanyDialog stocks={stocks} existingIds={selected.stockIds} onAdd={(stockId) => addStock(selected.id, stockId)} />
          </div>
          <WatchlistCompanyTable stocks={members} onRemove={(stockId) => removeStock(selected.id, stockId)} />
          <IntelligenceFeed items={listIntelligence} stocks={stocks} limit={listIntelligence.length} />
        </>
      ) : (
        <EmptyState icon={ListFilter} title="Create your first list" description="Watchlists make it easier to group companies by sector, investment thesis or research priority." action={<CreateWatchlistDialog onCreated={selectCreatedList} />} className="min-h-72 px-5" />
      )}

      <Dialog open={renaming} onOpenChange={setRenaming}>
        <DialogContent>
          <DialogHeader><DialogTitle>Rename watchlist</DialogTitle><DialogDescription>Choose a clear name for this group.</DialogDescription></DialogHeader>
          <form onSubmit={saveName} className="flex flex-col gap-4">
            <FieldGroup className="gap-3">
              <Field>
                <FieldLabel htmlFor="rename-watchlist">List name</FieldLabel>
                <Input id="rename-watchlist" autoFocus value={nextName} maxLength={40} onChange={(event) => setNextName(event.target.value)} onKeyDown={(event) => {
                  if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
                }} required />
              </Field>
            </FieldGroup>
            <DialogFooter><Button type="button" variant="outline" onClick={() => setRenaming(false)}>Cancel</Button><Button type="submit" disabled={!nextName.trim()}>Save changes</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogContent>
          <DialogHeader><DialogTitle>Delete this watchlist?</DialogTitle><DialogDescription>“{selected?.name}” will be removed from this browser. This does not change or delete any company data.</DialogDescription></DialogHeader>
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setConfirmDelete(false)}>Cancel</Button><Button variant="destructive" onClick={removeSelected}>Delete list</Button></div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
