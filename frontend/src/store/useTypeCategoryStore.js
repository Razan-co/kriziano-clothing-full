import { create } from "zustand";
import axios from "axios";

const useTypeCategoryStore = create((set) => ({
  subCategories: [],
  loading: false,
  error: null,

  fetchTypeCategories: async (type) => {
    set({ loading: true, error: null });
    try {
      // Example: http://localhost:5000/api/categories/type?type=women
      const res = await axios.get(
        `http://localhost:5000/api/categories/type?type=${type}`
      );
      set({ subCategories: res.data, loading: false });
    } catch (err) {
      set({
        error: err.message || "Failed to fetch categories",
        loading: false,
      });
    }
  },
}));

export default useTypeCategoryStore;
