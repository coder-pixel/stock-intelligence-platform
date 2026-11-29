"use client"

import { useState, type FormEvent } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useWatchlistStore } from "@/stores/watchlist-store"

interface CreateWatchlistDialogProps {
  compact?: boolean
  className?: string
  onCreated?: (id: string) => void
}

export function CreateWatchlistDialog({ compact = false, className, onCreated }: CreateWatchlistDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const createWatchlist = useWatchlistStore((state) => state.createWatchlist)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) return
    const createdId = createWatchlist(name)
    if (createdId) onCreated?.(createdId)
    setName("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        type="button"
        variant={compact ? "ghost" : "outline"}
        size={compact ? "icon-sm" : "sm"}
        className={className}
        aria-label="Create a watchlist"
        onClick={() => setOpen(true)}
      >
        <Plus data-icon={compact ? undefined : "inline-start"} aria-hidden="true" />
        {!compact && "New list"}
      </Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a watchlist</DialogTitle>
          <DialogDescription>Group companies you want to follow. Lists are saved in this browser.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <FieldGroup className="gap-3">
            <Field>
              <FieldLabel htmlFor="watchlist-name">List name</FieldLabel>
              <Input
                id="watchlist-name"
                autoFocus
                maxLength={40}
                placeholder="e.g. Long-term ideas"
                value={name}
                onChange={(event) => setName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
                }}
                required
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={!name.trim()}>Create list</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
