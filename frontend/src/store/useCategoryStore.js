import { create } from "zustand";
import axios from "axios";

const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,
  error: null,

  fetchCategories: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get("http://localhost:5000/api/categories/");
      set({ categories: res.data, loading: false });
    } catch (err) {
      set({ error: err.message || "Failed to fetch categories", loading: false });
    }
  },
}));

export default useCategoryStore;
