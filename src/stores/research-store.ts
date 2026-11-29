import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface ResearchState {
  savedItemIds: string[]
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  toggleSavedItem: (itemId: string) => void
}

export const useResearchStore = create<ResearchState>()(
  persist(
    (set) => ({
      savedItemIds: [],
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
      partialize: ({ savedItemIds }) => ({ savedItemIds }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
)
