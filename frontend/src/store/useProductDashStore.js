import { create } from "zustand";
import axios from "axios";
import ClientEndpoints from "../api/ClientEndpoints";

const API_BASE = "http://localhost:8000/api/admin/product";

const useProductDashStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,

  // ✅ Fetch all products
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(ClientEndpoints.PRODUCT_LIST)
      set({ products: res.data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // ✅ Add new product (use /add endpoint)
  addProduct: async (product) => {
    try {
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("colors", product.colors);
      formData.append("sizes", product.sizes);
      formData.append("description", product.description);
      if (product.image) formData.append("image", product.image);

      const res = await axios.post(`${API_BASE}/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ refresh products from backend (ensures id + image url are correct)
      await get().fetchProducts();

      return res.data;
    } catch (err) {
      console.error("Add product failed:", err);
    }
  },

  // ✅ Remove product
  removeProduct: async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      set({ products: get().products.filter((p) => p.id !== id) });
    } catch (err) {
      console.error("Delete failed:", err);
    }
  },
}));

export default useProductDashStore;
