import Link from "next/link"
import { ArrowUpRight, Search, ShieldCheck } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { MarketIndexCard } from "@/components/dashboard/market-index-card"
import { WatchlistOverview } from "@/components/dashboard/watchlist-overview"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"
import { SectionHeading } from "@/components/layout/section-heading"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { formatCurrency, formatDateLabel, formatPercent } from "@/lib/formatters/market"
import type { OverviewData, Stock } from "@/types/domain"
import { cn } from "@/lib/utils"

function RecentCompanies({ stocks }: { stocks: Stock[] }) {
  return (
    <section aria-labelledby="recent-companies-heading">
      <SectionHeading
        id="recent-companies-heading"
        title="Recently tracked"
        description="Illustrative closing figures for your core list."
        action={<Link href="/stocks" className={buttonVariants({ variant: "ghost", size: "sm", className: "h-8 text-xs text-muted-foreground" })}>Directory <ArrowUpRight data-icon="inline-end" aria-hidden="true" /></Link>}
      />
      <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-[0_1px_2px_rgba(20,36,54,0.025)]">
        {stocks.slice(0, 4).map((stock, index) => (
          <Link href={`/stocks/${encodeURIComponent(stock.symbol)}`} key={stock.id} className={cn("flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/50 sm:px-5", index > 0 && "border-t border-border/70")}>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-semibold text-muted-foreground">{stock.symbol.slice(0, 2)}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-medium text-foreground">{stock.name}</span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">{stock.symbol} · {stock.exchange}</span>
            </span>
            <span className="text-right">
              <span className="block text-[12px] font-medium tabular-nums text-foreground">{formatCurrency(stock.price)}</span>
              <span className={cn("mt-0.5 block text-[10px] tabular-nums", stock.changePercent >= 0 ? "text-positive" : "text-negative")}>{formatPercent(stock.changePercent)}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function ResearchNote() {
  return (
    <section className="rounded-xl border border-border/80 bg-card p-4 shadow-[0_1px_2px_rgba(20,36,54,0.025)] sm:p-5" aria-labelledby="research-note-heading">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-accent text-brand"><ShieldCheck size={16} aria-hidden="true" /></span>
        <h2 id="research-note-heading" className="text-[13px] font-semibold text-foreground">A thoughtful research loop</h2>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">Keep your process grounded: start with a company filing, compare it with the wider sector, and record your own view before making a decision.</p>
      <Link href="/research" className={buttonVariants({ variant: "outline", size: "sm", className: "mt-4 h-8 text-[11px]" })}>Open saved research <ArrowUpRight data-icon="inline-end" aria-hidden="true" /></Link>
    </section>
  )
}

export function OverviewContent({ data }: { data: OverviewData }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Your research workspace</p>
          <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Markets at a glance</h1>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">A focused view of your watchlists, company updates and the events on your radar.</p>
        </div>
        <Link href="/stocks" className={buttonVariants({ size: "sm", className: "w-fit" })}><Search data-icon="inline-start" aria-hidden="true" />Explore companies</Link>
      </div>

      <IllustrativeAlert title="Illustrative demo data — not live market information">
        <span className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <span>Prices, company updates and event dates are sample content for interface demonstration only. Figures are not verified and should not be used to make investment decisions.</span>
          <span className="shrink-0">Sample close · {formatDateLabel(data.asOf, { day: "numeric", month: "short", year: "numeric" })}</span>
        </span>
      </IllustrativeAlert>

      <section aria-labelledby="market-pulse-heading">
        <SectionHeading
          id="market-pulse-heading"
          title="Market pulse"
          description={`Illustrative index snapshot · sample close ${formatDateLabel(data.asOf, { day: "numeric", month: "short", year: "numeric" })}`}
          action={<span className="hidden text-[10px] text-muted-foreground sm:inline">{data.stocks.length} sample companies</span>}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {data.indices.map((index) => <MarketIndexCard key={index.id} index={index} />)}
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-8">
          <WatchlistOverview initialWatchlists={data.watchlists} stocks={data.stocks} />
          <RecentCompanies stocks={data.stocks} />
          <IntelligenceFeed items={data.intelligence} stocks={data.stocks} />
        </div>
        <aside className="flex min-w-0 flex-col gap-8" aria-label="Research context">
          <UpcomingEvents events={data.events} stocks={data.stocks} />
          <ResearchNote />
          <div className="rounded-xl border border-border/80 bg-muted/45 p-4">
            <p className="text-[11px] font-semibold text-foreground">Research, not recommendations</p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">MarketLens is an organization tool. It does not provide personalized financial, investment or trading advice.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
