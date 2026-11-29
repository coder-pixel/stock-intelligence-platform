import type { Watchlist } from "@/types/domain"

export const mockWatchlists: Watchlist[] = [
  { id: "core-watch", name: "Core watch", description: "Companies on your radar", stockIds: ["itc-ltd", "hdfc-bank", "reliance-industries", "infosys-ltd", "tata-motors"], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "financials", name: "Financials", description: "Banks and financial services", stockIds: ["hdfc-bank", "icici-bank"], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "consumer-companies", name: "Consumer companies", description: "Staples and discretionary", stockIds: ["itc-ltd", "hul-ltd"], updatedAt: "2026-11-27T15:30:00+05:30" },
]
