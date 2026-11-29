import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { defaultIntelligenceFilters, type IntelligenceFilters } from "@/services/intelligence"

interface ResearchState {
  savedItemIds: string[]
  intelligenceFilters: IntelligenceFilters
  setIntelligenceFilters: (filters: IntelligenceFilters) => void
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  toggleSavedItem: (itemId: string) => void
}

export const useResearchStore = create<ResearchState>()(
  persist(
    (set) => ({
      savedItemIds: [],
      intelligenceFilters: defaultIntelligenceFilters,
      setIntelligenceFilters: (intelligenceFilters) => set({ intelligenceFilters }),
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      toggleSavedItem: (itemId) =>
        set((state) => ({
          savedItemIds: state.savedItemIds.includes(itemId)
            ? state.savedItemIds.filter((id) => id !== itemId)
            : [...state.savedItemIds, itemId],
        })),
    }),
    {
      name: "marketlens-saved-research-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ savedItemIds, intelligenceFilters }) => ({ savedItemIds, intelligenceFilters }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
)
