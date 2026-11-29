import { UpcomingEvents } from "@/components/dashboard/upcoming-events"
import { getCorporateEvents, getStocks } from "@/services"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"

export const metadata = { title: "Events & results" }

export default async function EventsPage() {
  const [events, stocks] = await Promise.all([getCorporateEvents(), getStocks()])
  return <div className="flex flex-col gap-6"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Plan your research</p><h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Events & results</h1><p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">A sample calendar of company milestones to keep on your radar.</p></div><IllustrativeAlert title="Illustrative event calendar">Event names, dates and times are not confirmed. Verify actual announcements with the company or exchange before relying on them.</IllustrativeAlert><UpcomingEvents events={events} stocks={stocks} limit={events.length} /></div>
}
