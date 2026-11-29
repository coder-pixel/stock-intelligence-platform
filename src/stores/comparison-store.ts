import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export interface SavedComparison {
  id: string
  name: string
  stockIds: string[]
  savedAt: string
}

interface ComparisonState {
  selectedStockIds: string[]
  savedComparisons: SavedComparison[]
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  setSelectedStockIds: (stockIds: string[]) => void
  saveComparison: (name: string) => void
  loadComparison: (stockIds: string[]) => void
  deleteSavedComparison: (id: string) => void
}

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      selectedStockIds: ["hdfc-bank", "icici-bank", "reliance-industries"],
      savedComparisons: [],
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setSelectedStockIds: (stockIds) => set({ selectedStockIds: [...new Set(stockIds)].slice(0, 4) }),
      saveComparison: (name) => {
        const cleanName = name.trim()
        const stockIds = get().selectedStockIds
        if (cleanName.length === 0 || stockIds.length < 2) return
        set((state) => ({
          savedComparisons: [
            { id: crypto.randomUUID(), name: cleanName, stockIds: [...stockIds], savedAt: new Date().toISOString() },
            ...state.savedComparisons,
          ],
        }))
      },
      loadComparison: (stockIds) => set({ selectedStockIds: [...new Set(stockIds)].slice(0, 4) }),
      deleteSavedComparison: (id) =>
        set((state) => ({ savedComparisons: state.savedComparisons.filter((comparison) => comparison.id !== id) })),
    }),
    {
      name: "marketlens-comparisons-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ selectedStockIds, savedComparisons }) => ({ selectedStockIds, savedComparisons }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
)
