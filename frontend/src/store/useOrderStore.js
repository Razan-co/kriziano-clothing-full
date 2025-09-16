// src/store/useOrderStore.js
import { create } from "zustand";
import axios from "axios";

const useOrderStore = create((set) => ({
  orders: [],
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.get("http://localhost:5000/api/orders");
      set({ orders: data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));

export default useOrderStore;
