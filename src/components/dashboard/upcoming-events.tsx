import Link from "next/link"
import { ArrowUpRight, CalendarDays, ChevronRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { SectionHeading } from "@/components/layout/section-heading"
import { formatDateLabel } from "@/lib/formatters/market"
import type { CorporateEvent, Stock } from "@/types/domain"

interface UpcomingEventsProps {
  events: CorporateEvent[]
  stocks: Stock[]
}

export function UpcomingEvents({ events, stocks, limit = 3 }: UpcomingEventsProps & { limit?: number }) {
  const stockById = new Map(stocks.map((stock) => [stock.id, stock]))

  return (
    <section aria-labelledby="events-heading">
      <SectionHeading
        id="events-heading"
        title="Upcoming events"
        description="A preview of the sample company calendar."
        action={
          <Link href="/events" className={buttonVariants({ variant: "ghost", size: "sm", className: "h-8 text-xs text-muted-foreground" })}>
            Calendar <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </Link>
        }
      />
      <div className="rounded-xl border border-border/80 bg-card p-2 shadow-[0_1px_2px_rgba(20,36,54,0.025)]">
        {events.slice(0, limit).map((event) => {
          const stock = stockById.get(event.companyId)
          return (
            <article key={event.id} className="flex gap-3 rounded-lg px-2.5 py-3 transition-colors hover:bg-muted/60">
              <div className="flex w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-muted py-1.5 text-center">
                <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{formatDateLabel(event.date, { month: "short" })}</span>
                <span className="text-base font-semibold leading-5 text-foreground">{formatDateLabel(event.date, { day: "numeric" })}</span>
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <p className="truncate text-[12px] font-medium text-foreground">{event.title}</p>
                <p className="mt-1 truncate text-[10px] text-muted-foreground">{stock?.symbol ?? "Company"} · {event.type} · illustrative</p>
                <time dateTime={event.date} className="mt-1 block text-[10px] text-muted-foreground/80">{formatDateLabel(event.date, { weekday: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })} IST</time>
              </div>
              <ArrowUpRight className="mt-1 shrink-0 text-muted-foreground/60" size={14} aria-hidden="true" />
            </article>
          )
        })}
        {events.length === 0 && <div className="flex flex-col items-center py-8 text-center"><CalendarDays size={18} className="text-muted-foreground" aria-hidden="true" /><p className="mt-2 text-xs text-muted-foreground">No sample events listed.</p></div>}
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground">Dates are illustrative and are not confirmed company announcements.</p>
    </section>
  )
}
