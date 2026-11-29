import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { getDefaultWatchlists } from "@/services"
import type { Watchlist } from "@/types/domain"

interface WatchlistState {
  watchlists: Watchlist[]
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  createWatchlist: (name: string) => string | null
  renameWatchlist: (id: string, name: string) => void
  moveWatchlist: (id: string, direction: "up" | "down") => void
  deleteWatchlist: (id: string) => void
  addStock: (watchlistId: string, stockId: string) => void
  removeStock: (watchlistId: string, stockId: string) => void
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      watchlists: getDefaultWatchlists(),
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      createWatchlist: (name) => {
        const cleanName = name.trim()
        if (!cleanName) return null
        const id = crypto.randomUUID()
        set((state) => ({
          watchlists: [
            ...state.watchlists,
            {
              id,
              name: cleanName,
              description: "Your custom company list",
              stockIds: [],
              updatedAt: new Date().toISOString(),
            },
          ],
        }))
        return id
      },
      renameWatchlist: (id, name) => {
        const cleanName = name.trim()
        if (!cleanName) return
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === id ? { ...watchlist, name: cleanName } : watchlist
          ),
        }))
      },
      moveWatchlist: (id, direction) =>
        set((state) => {
          const currentIndex = state.watchlists.findIndex((watchlist) => watchlist.id === id)
          const nextIndex = currentIndex + (direction === "up" ? -1 : 1)
          if (currentIndex < 0 || nextIndex < 0 || nextIndex >= state.watchlists.length) return state
          const watchlists = [...state.watchlists]
          const currentWatchlist = watchlists[currentIndex]
          watchlists[currentIndex] = watchlists[nextIndex]
          watchlists[nextIndex] = currentWatchlist
          return { watchlists }
        }),
      deleteWatchlist: (id) =>
        set((state) => ({ watchlists: state.watchlists.filter((watchlist) => watchlist.id !== id) })),
      addStock: (watchlistId, stockId) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) => {
            if (watchlist.id !== watchlistId || watchlist.stockIds.includes(stockId)) return watchlist
            return { ...watchlist, stockIds: [...watchlist.stockIds, stockId], updatedAt: new Date().toISOString() }
          }),
        })),
      removeStock: (watchlistId, stockId) =>
        set((state) => ({
          watchlists: state.watchlists.map((watchlist) =>
            watchlist.id === watchlistId
              ? { ...watchlist, stockIds: watchlist.stockIds.filter((id) => id !== stockId), updatedAt: new Date().toISOString() }
              : watchlist
          ),
        })),
    }),
    {
      name: "marketlens-watchlists-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ watchlists }) => ({ watchlists }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
)
