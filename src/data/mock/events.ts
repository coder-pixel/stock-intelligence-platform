import type { CorporateEvent } from "@/types/domain"

export const mockEvents: CorporateEvent[] = [
  { id: "event-infosys-investor-day", companyId: "infosys-ltd", title: "Investor day", type: "Investor event", date: "2026-12-03T10:00:00+05:30", sourceName: "Company calendar", isSample: true },
  { id: "event-itc-results", companyId: "itc-ltd", title: "Quarterly results", type: "Earnings", date: "2026-12-08T15:30:00+05:30", sourceName: "Illustrative calendar", isSample: true },
  { id: "event-hdfc-results", companyId: "hdfc-bank", title: "Quarterly results", type: "Earnings", date: "2026-12-12T15:30:00+05:30", sourceName: "Illustrative calendar", isSample: true },
  { id: "event-reliance-corporate", companyId: "reliance-industries", title: "Board meeting", type: "Corporate action", date: "2026-12-16T12:00:00+05:30", sourceName: "Illustrative calendar", isSample: true },
]
