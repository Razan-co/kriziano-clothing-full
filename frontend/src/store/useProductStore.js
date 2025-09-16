import { create } from "zustand";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/product";

const useProductStore = create((set, get) => ({
  products: [],
  likedProducts: [],
  minPrice: 100,
  maxPrice: 5000,
  openFilter: { price: true, size: true, ratings: true, category: true, budget: true },
  showFilters: true,
  loading: false,
  error: null,
  selectedSizes: [],
  selectedRating: null,
  selectedCategory: null,
  selectedBudget: null,
  currentProduct: null,

  // --- Fetch all products ---
  fetchProducts: async () => {
    try {
      set({ loading: true });
      const { data } = await axios.get(API_BASE);

      const products = Array.isArray(data) ? data : data.products || [];
      set({ products, loading: false });
    } catch (error) {
      set({ error: error.message, products: [], loading: false });
    }
  },

  // --- Filter products ---
  filterProducts: async () => {
    try {
      set({ loading: true });
      const {
        minPrice,
        maxPrice,
        selectedSizes,
        selectedRating,
        selectedCategory,
        selectedBudget,
      } = get();

      const params = {
        minPrice,
        maxPrice,
        size: selectedSizes.join(","),
        rating: selectedRating,
        category: selectedCategory,
        budget: selectedBudget,
      };

      const { data } = await axios.get(`${API_BASE}/filter`, { params });

      const products = Array.isArray(data) ? data : data.products || [];
      set({ products, loading: false });
    } catch (error) {
      set({ error: error.message, products: [], loading: false });
    }
  },

  // --- Fetch single product ---
  fetchProductById: async (id) => {
    try {
      set({ loading: true });
      const { data } = await axios.get(`${API_BASE}/${id}`);

      const product = data.product || data || null;
      set({ currentProduct: product, loading: false });
    } catch (error) {
      set({ error: error.message, currentProduct: null, loading: false });
    }
  },

  // --- Local actions ---
  setMinPrice: (value) => {
    set((state) => ({ minPrice: Math.min(value, state.maxPrice) }));
    get().filterProducts();
  },

  setMaxPrice: (value) => {
    set((state) => ({ maxPrice: Math.max(value, state.minPrice) }));
    get().filterProducts();
  },

  toggleSize: (size) => {
    set((state) => ({
      selectedSizes: state.selectedSizes.includes(size)
        ? state.selectedSizes.filter((s) => s !== size)
        : [...state.selectedSizes, size],
    }));
    get().filterProducts();
  },

  setRating: (rating) => {
    set({ selectedRating: rating });
    get().filterProducts();
  },

  setCategory: (category) => {
    set({ selectedCategory: category });
    get().filterProducts();
  },

  setBudget: (budget) => {
    set({ selectedBudget: budget });
    get().filterProducts();
  },

  toggleLike: (id) => {
    set((state) => ({
      likedProducts: state.likedProducts.includes(id)
        ? state.likedProducts.filter((pid) => pid !== id)
        : [...state.likedProducts, id],
    }));
  },

  toggleFilter: (filter) =>
    set((state) => ({
      openFilter: { ...state.openFilter, [filter]: !state.openFilter[filter] },
    })),

  toggleShowFilters: () =>
    set((state) => ({ showFilters: !state.showFilters })),
}));

export default useProductStore;
