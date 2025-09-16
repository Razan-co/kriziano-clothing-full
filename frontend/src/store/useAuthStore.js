// src/store/useAuthStore.js
import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  mobile: "",
  loading: false,
  error: null,
  success: false,
  isAuthenticated: false,

  setMobile: (mobile) => set({ mobile }),

  requestLoginOtp: async (mobile) => {
    set({ loading: true, error: null, success: false })
    try {
      // Save mobile so OTP page can use it
      set({ mobile });

      const res = await axios.post("http://localhost:5000/api/auth/request-login-otp", {
        phone:mobile,
      });

      set({ loading: false, success: true })
      return res.data
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || "Failed to send OTP",
      });
    }
  },

  verifyLoginOtp: async (otp) => {
    set({ loading: true, error: null })
    try {
      const { mobile } = useAuthStore.getState();
      const res = await axios.post("http://localhost:5000/api/auth/verify-login-otp", {
        mobile,
        otp,
      });

      set({ loading: false, isAuthenticated: true })
      return res.data
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || "Invalid OTP",
      });
    }
  },
    logoutUser: async () => {
    set({ loading: true, error: null });
    try {
      await axios.post("http://localhost:5000/api/auth/logout-user");
      set({
        mobile: "",
        isAuthenticated: false,
        success: false,
        loading: false,
      });
      localStorage.removeItem("otp_expiry");
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || "Logout failed",
      });
    }
  },
  checkAuth: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get("http://localhost:5000/api/auth/auth-check");
      if (res.data?.authenticated) {
        set({
          isAuthenticated: true,
          mobile: res.data?.mobile || "",
          loading: false,
        });
      } else {
        set({
          isAuthenticated: false,
          mobile: "",
          loading: false,
        });
      }
      return res.data;
    } catch (err) {
      set({
        isAuthenticated: false,
        mobile: "",
        loading: false,
        error: err.response?.data?.message || "Auth check failed",
      });
    }
  },
}));



// // src/store/useAuthStore.js
// import { create } from "zustand";
// import axios from "axios";

// export const useAuthStore = create((set) => ({
//   loading: false,
//   error: null,
//   success: false,

//   requestLoginOtp: async (mobile) => {
//     set({ loading: true, error: null, success: false });
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/request-login-otp", {
//         mobile,
//       });

//       set({ loading: false, success: true });
//       return res.data;
//     } catch (err) {
//       set({
//         loading: false,
//         error: err.response?.data?.message || "Failed to send OTP",
//       });
//     }
//   },
// }));
