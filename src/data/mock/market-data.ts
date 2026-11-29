import type { MarketIndex, Stock } from "@/types/domain"

const stockSeeds: Omit<Stock, "listings">[] = [
  { id: "itc-ltd", name: "ITC Limited", symbol: "ITC", exchange: "NSE", sector: "Consumer staples", price: 412.65, change: 3.2, changePercent: 0.78, marketCap: "₹5.16T", color: "#397b64", sparkline: [24, 28, 26, 34, 31, 39, 42, 40, 48], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "hdfc-bank", name: "HDFC Bank Limited", symbol: "HDFCBANK", exchange: "NSE", sector: "Banking", price: 1874.2, change: -8.1, changePercent: -0.43, marketCap: "₹14.3T", color: "#315fa8", sparkline: [43, 47, 44, 41, 46, 38, 42, 36, 39], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "reliance-industries", name: "Reliance Industries Limited", symbol: "RELIANCE", exchange: "NSE", sector: "Energy & retail", price: 1462.8, change: 11.4, changePercent: 0.79, marketCap: "₹19.7T", color: "#7f6c42", sparkline: [30, 26, 34, 31, 39, 36, 43, 40, 48], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "infosys-ltd", name: "Infosys Limited", symbol: "INFY", exchange: "NSE", sector: "Information technology", price: 1588.5, change: 14.7, changePercent: 0.93, marketCap: "₹6.58T", color: "#397b64", sparkline: [22, 28, 27, 35, 32, 38, 36, 44, 49], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "tata-motors", name: "Tata Motors Limited", symbol: "TATAMOTORS", exchange: "NSE", sector: "Automotive", price: 684.3, change: -5.6, changePercent: -0.81, marketCap: "₹2.52T", color: "#936050", sparkline: [48, 42, 45, 38, 41, 35, 38, 31, 29], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "icici-bank", name: "ICICI Bank Limited", symbol: "ICICIBANK", exchange: "NSE", sector: "Banking", price: 1264.75, change: 6.25, changePercent: 0.5, marketCap: "₹8.91T", color: "#397b64", sparkline: [31, 34, 30, 38, 35, 40, 38, 45, 47], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "hul-ltd", name: "Hindustan Unilever Limited", symbol: "HINDUNILVR", exchange: "NSE", sector: "Consumer staples", price: 2468.1, change: -12.3, changePercent: -0.5, marketCap: "₹5.79T", color: "#936050", sparkline: [45, 42, 47, 39, 43, 36, 40, 34, 31], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "tcs-ltd", name: "Tata Consultancy Services Limited", symbol: "TCS", exchange: "NSE", sector: "Information technology", price: 3244.9, change: 19.6, changePercent: 0.61, marketCap: "₹11.7T", color: "#397b64", sparkline: [24, 29, 25, 34, 31, 36, 33, 41, 44], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "larsen-toubro", name: "Larsen & Toubro Limited", symbol: "LT", exchange: "NSE", sector: "Industrials", price: 3728.4, change: 22.5, changePercent: 0.61, marketCap: "₹5.13T", color: "#397b64", sparkline: [27, 30, 28, 36, 33, 40, 37, 44, 47], updatedAt: "2026-11-27T15:30:00+05:30" },
]

export const mockStocks: Stock[] = stockSeeds.map((stock) => ({
  ...stock,
  listings: [{
    id: `${stock.id}-${stock.exchange.toLowerCase()}`,
    symbol: stock.symbol,
    exchange: stock.exchange,
    isin: null,
    exchangeInstrumentId: null,
    currency: "INR",
  }],
}))

export const mockMarketIndices: MarketIndex[] = [
  { id: "nifty-50", name: "NIFTY 50", symbol: "NIFTY", value: 26142.35, change: 84.25, changePercent: 0.32, series: [33, 38, 35, 42, 39, 46, 43, 51, 48, 58, 54, 63], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "sensex", name: "SENSEX", symbol: "SENSEX", value: 85634.18, change: 273.4, changePercent: 0.32, series: [29, 34, 31, 39, 36, 44, 41, 49, 46, 54, 52, 60], updatedAt: "2026-11-27T15:30:00+05:30" },
  { id: "nifty-bank", name: "NIFTY BANK", symbol: "BANKNIFTY", value: 59214.6, change: -115.8, changePercent: -0.2, series: [55, 49, 52, 44, 48, 42, 46, 39, 43, 37, 40, 35], updatedAt: "2026-11-27T15:30:00+05:30" },
]
