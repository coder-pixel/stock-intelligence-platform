import type { ReactNode } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { ThemeController } from "@/components/layout/store-hydration"
import { brand } from "@/config/brand"
import type { Stock } from "@/types/domain"

interface AppShellProps {
  children: ReactNode
  stocks: Stock[]
  currentDate: string
}

export function AppShell({ children, stocks, currentDate }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="sr-only z-50 rounded-md bg-background px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>
      <ThemeController />
      <AppSidebar />
      <div className="min-h-screen lg:pl-[252px]">
        <AppHeader stocks={stocks} currentDate={currentDate} />
        <main id="main-content" className="mx-auto w-full max-w-[1600px] px-4 pb-10 pt-7 md:px-8 md:pt-9">
          {children}
          <footer className="mt-10 flex flex-col gap-1 border-t border-border/70 pt-4 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>{brand.name} · Research and information only</span>
            <span>Sample data is illustrative. Not live market information or investment advice.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
