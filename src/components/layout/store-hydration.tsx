"use client"

import { useEffect } from "react"
import { useComparisonStore } from "@/stores/comparison-store"
import { useResearchStore } from "@/stores/research-store"
import { useUiPreferencesStore } from "@/stores/ui-preferences-store"
import { useWatchlistStore } from "@/stores/watchlist-store"

export function StoreHydration() {
  useEffect(() => {
    void useWatchlistStore.persist.rehydrate()
    void useResearchStore.persist.rehydrate()
    void useComparisonStore.persist.rehydrate()
    void useUiPreferencesStore.persist.rehydrate()
  }, [])

  return null
}

export function ThemeController() {
  const theme = useUiPreferencesStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.style.colorScheme = theme
  }, [theme])

  return null
}
