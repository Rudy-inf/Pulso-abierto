import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavoritesStore = {
  favorites: string[]
  toggleFavorite: (id: string) => void
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) => set((state) => ({
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((favorite) => favorite !== id)
          : [...state.favorites, id],
      })),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
)
