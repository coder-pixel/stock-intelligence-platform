"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Activity,
  Bookmark,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  CircleDollarSign,
  Compass,
  LayoutDashboard,
  ListFilter,
  Settings2,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { CreateWatchlistDialog } from "@/features/watchlists/components/create-watchlist-dialog"
import { brand } from "@/config/brand"
import { useWatchlistStore } from "@/stores/watchlist-store"

const primaryLinks: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: "/overview", icon: LayoutDashboard },
  { label: "My watchlists", href: "/watchlists", icon: ListFilter },
  { label: "Market intelligence", href: "/intelligence", icon: Activity },
  { label: "Stock research", href: "/stocks", icon: Compass },
  { label: "Compare stocks", href: "/compare", icon: ChartNoAxesCombined },
  { label: "My portfolio", href: "/portfolio", icon: CircleDollarSign },
  { label: "Events & results", href: "/events", icon: CalendarDays },
  { label: "Sector insights", href: "/sectors", icon: Sparkles },
  { label: "Saved research", href: "/research", icon: Bookmark },
]

interface SidebarContentProps {
  onNavigate?: () => void
}

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const pathname = usePathname()
  const watchlists = useWatchlistStore((state) => state.watchlists)

  function isActive(href: string) {
    return href === "/overview" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="flex h-full flex-col">
      <Link href="/overview" onClick={onNavigate} className="flex items-center gap-3 px-5 py-5" aria-label={`${brand.name} overview`}>
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <ChartNoAxesCombined size={18} strokeWidth={2.3} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-[15px] font-semibold tracking-tight text-foreground">{brand.name}</span>
          <span className="block text-[10px] leading-4 text-muted-foreground">Research workspace</span>
        </span>
      </Link>

      <div className="px-3 pb-2 pt-3">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Workspace</p>
        <nav aria-label="Primary navigation" className="flex flex-col gap-0.5">
          {primaryLinks.map(({ label, href, icon: Icon }) => {
            const active = isActive(href)
            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex min-h-9 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors",
                  active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
                )}
              >
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                {active && <span className="h-4 w-0.5 rounded-full bg-brand" aria-hidden="true" />}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="px-3 pt-5">
        <div className="flex items-center justify-between px-3 pb-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Your lists</p>
          <CreateWatchlistDialog compact className="size-7" />
        </div>
        <div className="flex flex-col gap-0.5">
          {watchlists.map((watchlist) => (
            <Link
              key={watchlist.id}
              href={`/watchlists?list=${encodeURIComponent(watchlist.id)}`}
              onClick={onNavigate}
              className="flex min-h-8 items-center gap-2.5 rounded-lg px-3 text-[12px] text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
            >
              <span className="size-1.5 rounded-full bg-brand/70" aria-hidden="true" />
              <span className="flex-1 truncate">{watchlist.name}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground/70">{watchlist.stockIds.length}</span>
            </Link>
          ))}
          {watchlists.length === 0 && <p className="px-3 py-2 text-xs text-muted-foreground">Create a list to get started.</p>}
        </div>
      </div>

      <div className="mt-auto px-3 pb-4 pt-6">
        <div className="mb-4 rounded-xl border border-border/80 bg-card p-3.5">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-medium text-foreground">
            <span className="size-1.5 rounded-full bg-warning" aria-hidden="true" />
            Demo workspace
          </div>
          <p className="text-[10px] leading-relaxed text-muted-foreground">Sample market figures and company updates are illustrative, not live data.</p>
        </div>
        <Link
          href="/settings"
          onClick={onNavigate}
          aria-current={isActive("/settings") ? "page" : undefined}
          className={cn(
            "flex min-h-9 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground",
            isActive("/settings") && "bg-accent text-accent-foreground"
          )}
        >
          <Settings2 size={16} strokeWidth={1.8} aria-hidden="true" />
          Settings
          <ChevronRight size={14} className="ml-auto opacity-50" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] border-r border-border/80 bg-sidebar lg:block">
      <SidebarContent />
    </aside>
  )
}
