import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:8000/api/admin/order";

const useOrderDashStore = create((set) => ({
  orders: [],

  // Fetch all or filtered orders by status
  fetchOrdersByStatus: async (status) => {
    try {
      let url = API_URL;
      if (status === "Delivered") url += "/delivered";
      else if (status === "Pending") url += "/processing";
      else if (status === "Cancelled") url += "/cancelled";

      const res = await axios.get(url);
      set({ orders: res.data.orders || res.data });
    } catch (error) {
      console.error("❌ Error fetching orders:", error);
    }
  },

  // Update order status
  updateOrderStatus: async (id, newStatus) => {
    try {
      const res = await axios.patch(`${API_URL}/${id}`, { status: newStatus });
      set((state) => ({
        orders: state.orders.map((o) =>
          o.id === id ? { ...o, status: res.data.status || newStatus } : o
        ),
      }));
    } catch (error) {
      console.error("❌ Error updating order:", error);
    }
  },
}));

export default useOrderDashStore;
