// src/store/useFavoriteStore.js
import { create } from "zustand";
import axios from "axios";

const useFavoriteStore = create((set, get) => ({
  favorites: [],
  loading: false,
  error: null,

  // Fetch favorites from API
  fetchFavorites: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.get("http://localhost:5000/api/favorite");
      set({ favorites: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Add product to favorites
  addToFavorite: async (product) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/favorite/add",
        product
      );
      set({ favorites: [...get().favorites, data] });
    } catch (error) {
      console.error("Error adding favorite:", error);
    }
  },

  // Remove product from favorites
  removeFromFavorite: async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/favorite/remove/${id}`);
      set({ favorites: get().favorites.filter((item) => item.id !== id) });
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  },

  // Update quantity
  updateQuantity: async (id, quantity) => {
    try {
      await axios.put(`http://localhost:5000/api/favorite/update/${id}`, {
        quantity,
      });
      set({
        favorites: get().favorites.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      });
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  },
}));

export default useFavoriteStore;
