import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

type Theme = "light" | "dark"

interface UiPreferencesState {
  theme: Theme
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
  toggleTheme: () => void
}

export const useUiPreferencesStore = create<UiPreferencesState>()(
  persist(
    (set) => ({
      theme: "light",
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    {
      name: "marketlens-preferences-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ theme }) => ({ theme }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
)
