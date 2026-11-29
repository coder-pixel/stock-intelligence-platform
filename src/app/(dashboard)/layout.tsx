import type { ReactNode } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { getStocks } from "@/services"

export default async function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const stocks = await getStocks()
  const currentDate = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date())

  return <AppShell stocks={stocks} currentDate={currentDate}>{children}</AppShell>
}
