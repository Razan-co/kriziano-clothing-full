import { create } from "zustand";
import axios from "axios";

const useArrivalStore = create((set) => ({
  newArrival: [],
  offerArrival: [],
  loading: false,
  error: null,

  // Fetch New Arrivals
  fetchNewArrivals: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get("http://localhost:5000/api/product/new-arrivals");
      set({ newArrival: res.data, loading: false });
    } catch (err) {
      set({ error: err.message || "Failed to fetch new arrivals", loading: false });
    }
  },

  // Fetch Offer Arrivals
  fetchOfferArrivals: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get("http://localhost:5000/api/product/offer-arrivals");
      set({ offerArrival: res.data, loading: false });
    } catch (err) {
      set({ error: err.message || "Failed to fetch offer arrivals", loading: false });
    }
  },
}));

export default useArrivalStore;
