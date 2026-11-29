"use client"

import { MonitorCog, Moon, Sun } from "lucide-react"
import { useUiPreferencesStore } from "@/stores/ui-preferences-store"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"

export function SettingsWorkspace() {
  const theme = useUiPreferencesStore((state) => state.theme)
  const toggleTheme = useUiPreferencesStore((state) => state.toggleTheme)

  return (
    <div className="flex flex-col gap-6">
      <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Workspace preferences</p><h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Settings</h1><p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">Make this research workspace comfortable for your day-to-day review.</p></div>
      <section className="overflow-hidden rounded-xl border border-border/80 bg-card" aria-labelledby="appearance-heading">
        <div className="flex items-start gap-3 border-b border-border/70 p-4 sm:p-5"><span className="grid size-9 place-items-center rounded-lg bg-accent text-brand"><MonitorCog size={17} aria-hidden="true" /></span><div><h2 id="appearance-heading" className="text-sm font-semibold text-foreground">Appearance</h2><p className="mt-1 text-xs text-muted-foreground">Choose the color scheme for this browser.</p></div></div>
        <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-5"><div><p className="text-xs font-medium text-foreground">{theme === "light" ? "Light theme" : "Dark theme"}</p><p className="mt-1 text-[10px] text-muted-foreground">Your preference is saved locally in this browser.</p></div><ToggleGroup aria-label="Color theme" value={[theme]} onValueChange={(value) => { if ((value[0] === "light" || value[0] === "dark") && value[0] !== theme) toggleTheme() }} variant="outline" size="sm"><ToggleGroupItem value="light"><Sun data-icon="inline-start" aria-hidden="true" />Light</ToggleGroupItem><ToggleGroupItem value="dark"><Moon data-icon="inline-start" aria-hidden="true" />Dark</ToggleGroupItem></ToggleGroup></div>
      </section>
      <section className="rounded-xl border border-border/80 bg-card p-4 sm:p-5" aria-labelledby="local-data-heading"><h2 id="local-data-heading" className="text-sm font-semibold text-foreground">Local demo data</h2><p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted-foreground">Watchlists, saved research and display preferences are stored in this browser only. No sign-in, account sync, external data connection or live exchange feed is configured in this scaffold.</p></section>
      <IllustrativeAlert title="Financial information notice">All market prices, company summaries and event dates displayed in MarketLens are illustrative examples. They are not verified, current or complete, and are not financial, investment or trading advice.</IllustrativeAlert>
    </div>
  )
}
