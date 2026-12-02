import { create } from "zustand";

export const useFavoritesStore = create((set) => ({
  favorites: [],

  addFavorite: (city) =>
    set((state) =>
      state.favorites.some((c) => c.id === city.id)
        ? state
        : { favorites: [...state.favorites, city] },
    ),

  removeFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((c) => c.id !== id),
    })),
}));
