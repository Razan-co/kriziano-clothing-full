// src/store/useCheckoutStore.js
import { create } from "zustand";
import axios from "axios";

const useCheckoutStore = create((set, get) => ({
  checkoutItem: null, // ✅ Specific product selected for checkout
  loading: false,
  error: null,

  // ✅ Checkout form data (with address included here itself)
  formData: {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    country: "",
    city: "",
    state: "",
    zip: "",
    billingDifferent: false,
    paymentMode: "",
  },

  // ✅ Set checkout product (called from Cart page)
  setCheckoutItem: (item) => set({ checkoutItem: item }),

  // ✅ Update form fields
  updateForm: (name, value) =>
    set((state) => ({
      formData: { ...state.formData, [name]: value },
    })),

  // ✅ Place Order (COD or Online after payment success)
  placeOrder: async () => {
    const { checkoutItem, formData } = get();
    if (!formData.paymentMode) {
      alert("⚠️ Please select a payment mode before placing the order.");
      return;
    }

    try {
      // ✅ Optionally send order + address directly to backend
      // await axios.post("http://localhost:5000/api/orders", { checkoutItem, formData });

      alert("✅ Order Placed Successfully!");
      set({ checkoutItem: null }); // clear item after order
    } catch (err) {
      console.error("Error placing order:", err);
      alert("❌ Failed to place order");
    }
  },

  // ✅ Razorpay Online Payment
  startPayment: async () => {
    const { checkoutItem, formData, placeOrder } = get();
    if (!checkoutItem) {
      alert("No product selected for checkout!");
      return;
    }

    try {
      set({ loading: true, error: null });

      // Step 1: Create Razorpay order from backend
      const { data } = await axios.post("http://localhost:5000/api/payment/create-order", {
        amount: checkoutItem.price * 100, // Razorpay expects paise
        currency: "INR",
        receipt: `receipt_${checkoutItem.id}_${Date.now()}`,
      });

      const options = {
        key: "YOUR_RAZORPAY_KEY_ID", // replace with your Razorpay key
        amount: data.amount,
        currency: data.currency,
        name: "My Store",
        description: checkoutItem.name,
        image: checkoutItem.image,
        order_id: data.id,
        handler: async function (response) {
          try {
            // Step 2: Verify payment
            await axios.post("http://localhost:5000/api/payment/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            alert("✅ Payment Successful!");
            // 🔹 Mark payment mode as online
            set((state) => ({
              formData: { ...state.formData, paymentMode: "online" },
            }));
            await placeOrder(); // save order + clear checkout item
          } catch (err) {
            console.error("Verification error:", err);
            alert("❌ Payment verification failed!");
          }
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#1E3A8A",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
}));

export default useCheckoutStore;
