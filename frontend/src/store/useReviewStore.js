import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api/review";

const useReviewStore = create((set) => ({
  reviews: [],
  loading: false,
  error: null,

  // Fetch reviews
  fetchReviews: async () => {
    set({ loading: true });
    try {
      const res = await axios.get(`${API_URL}`);
      set({ reviews: res.data, loading: false, error: null });
    } catch (err) {
      set({ error: "Failed to fetch reviews", loading: false });
    }
  },

  // Add review
  addReview: async (newReview) => {
    try {
      const res = await axios.post(`${API_URL}/add`, newReview, {
        headers: { "Content-Type": "application/json" },
      });

      // Refresh the list after adding
      const updated = await axios.get(`${API_URL}`);
      set({ reviews: updated.data, error: null });

      return res.data;
    } catch (err) {
      set({ error: "Failed to add review" });
    }
  },
}));

export default useReviewStore;
