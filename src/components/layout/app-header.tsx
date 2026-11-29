"use client"

import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { useRouter } from "next/navigation"
import { Bell, CalendarDays, ChevronDown, Command, Moon, Search, Sun, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MobileNavigation } from "@/components/layout/mobile-navigation"
import { useUiPreferencesStore } from "@/stores/ui-preferences-store"
import type { Stock } from "@/types/domain"
import { filterStockRecords } from "@/services"

interface AppHeaderProps {
  stocks: Stock[]
  currentDate: string
}

export function AppHeader({ stocks, currentDate }: AppHeaderProps) {
  const router = useRouter()
  const theme = useUiPreferencesStore((state) => state.theme)
  const toggleTheme = useUiPreferencesStore((state) => state.toggleTheme)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [notificationRead, setNotificationRead] = useState(false)

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return stocks.slice(0, 5)
    return filterStockRecords(stocks, normalized).slice(0, 6)
  }, [query, stocks])

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  function openStock(symbol: string) {
    setSearchOpen(false)
    setQuery("")
    router.push(`/stocks/${encodeURIComponent(symbol)}`)
  }

  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229 && searchResults[0]) {
      openStock(searchResults[0].symbol)
    }
  }

  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between gap-3 border-b border-border/80 bg-background/95 px-4 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <MobileNavigation />
        <div className="hidden min-w-0 items-center gap-2 text-xs text-muted-foreground sm:flex">
          <span>Workspace</span>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-foreground">India equities</span>
        </div>
        <div className="sm:hidden">
          <p className="text-sm font-semibold tracking-tight text-foreground">MarketLens</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <Button
          variant="outline"
          size="sm"
          className="h-9 w-9 px-0 text-muted-foreground sm:w-[230px] sm:justify-start sm:px-3"
          onClick={() => setSearchOpen(true)}
          aria-label="Search companies"
        >
          <Search data-icon="inline-start" aria-hidden="true" />
          <span className="hidden flex-1 text-left font-normal sm:inline">Search companies...</span>
          <span className="hidden items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
            <Command size={10} aria-hidden="true" /> K
          </span>
        </Button>
        <div className="hidden items-center gap-2 border-l border-border pl-3 text-xs text-muted-foreground xl:flex">
          <CalendarDays size={14} aria-hidden="true" />
          <time>{currentDate}</time>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          onClick={toggleTheme}
        >
          {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={notificationRead ? "Notifications" : "Notifications, demo updates available"}
          onClick={() => setNotificationsOpen(true)}
        >
          <Bell aria-hidden="true" />
          {!notificationRead && <span className="absolute right-2 top-2 size-1.5 rounded-full bg-brand" aria-hidden="true" />}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="sm" className="gap-2 pl-1.5" aria-label="Open profile menu" />}>
            <span className="grid size-7 place-items-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">AS</span>
            <ChevronDown size={13} className="hidden text-muted-foreground sm:block" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <span className="block text-xs font-medium text-foreground">Ananya Sharma</span>
              <span className="block pt-1 text-[11px] text-muted-foreground">Personal research workspace</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <UserRound aria-hidden="true" /> Profile & settings
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[18%] max-w-xl translate-y-0">
          <DialogHeader>
            <DialogTitle>Search companies</DialogTitle>
            <DialogDescription>Search the illustrative NSE company directory by name, symbol or sector.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <FieldGroup className="gap-2">
              <Field>
                <FieldLabel htmlFor="global-company-search" className="sr-only">Search company directory</FieldLabel>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} aria-hidden="true" />
                  <Input
                    id="global-company-search"
                    autoFocus
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Try Infosys or HDFCBANK"
                    className="pl-9"
                  />
                </div>
              </Field>
            </FieldGroup>
            <div className="max-h-[min(50vh,360px)] overflow-y-auto" aria-label="Company search results">
              {searchResults.length > 0 ? searchResults.map((stock) => (
                <button
                  key={stock.id}
                  type="button"
                  onClick={() => openStock(stock.symbol)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-semibold text-foreground">{stock.symbol.slice(0, 2)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{stock.name}</span>
                    <span className="block text-xs text-muted-foreground">{stock.symbol} · {stock.exchange} · {stock.sector}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">Open</span>
                </button>
              )) : (
                <p className="py-8 text-center text-sm text-muted-foreground">No matching sample companies found.</p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Workspace updates</DialogTitle>
            <DialogDescription>Local demo notifications. No external alerts are connected.</DialogDescription>
          </DialogHeader>
          <div className="rounded-xl border border-border p-3.5">
            <p className="text-sm font-medium">Your research workspace is ready</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Sample data has been loaded for your lists. Figures and company updates are illustrative only.</p>
          </div>
          <Button onClick={() => { setNotificationRead(true); setNotificationsOpen(false) }}>Mark as read</Button>
        </DialogContent>
      </Dialog>
    </header>
  )
}
