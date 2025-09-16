// src/store/useCartStore.js
import { create } from "zustand";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/cartItem";

export const useCartStore = create((set, get) => ({
  cart: [],

  // ✅ Fetch all cart items
  fetchCart: async () => {
    try {
      const res = await axios.get(API_BASE);
      set({ cart: res.data || [] });
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  },

  // ✅ Fetch single cart item by ID
  getCartById: async (id) => {
    try {
      const res = await axios.get(`${API_BASE}/${id}`);
      return res.data;
    } catch (error) {
      console.error("Error fetching cart item:", error);
      return null;
    }
  },

  // ✅ Add item to cart
  addToCart: async (product) => {
    try {
      await axios.post(`${API_BASE}/add`, product);
      await get().fetchCart();
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  },

  // ✅ Remove item from cart
  removeFromCart: async (id) => {
    try {
      await axios.delete(`${API_BASE}/remove/${id}`);
      await get().fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  },

  // ✅ Update item quantity
  updateQty: async (id, qty) => {
    try {
      await axios.put(`${API_BASE}/update/${id}`, { qty: Number(qty) });
      await get().fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  },

  // ✅ Clear cart
  clearCart: async () => {
    try {
      const state = get();
      await Promise.all(
        state.cart.map((item) =>
          axios.delete(`${API_BASE}/remove/${item.id}`)
        )
      );
      set({ cart: [] });
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  },
}));
