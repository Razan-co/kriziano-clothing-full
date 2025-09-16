// Checkout.jsx
import React, { useEffect } from "react";
import {FaTrashAlt,} from "react-icons/fa";
import useCheckoutStore from "../store/useCheckoutStore";

export default function Checkout() {
  const {
    cart,
    formData,
    fetchCart,
    updateForm,
    updateQuantity,
    removeFromCart,
    placeOrder,
  } = useStore();

  const { addAddress } = useAddressStore();

  const { setCheckoutItem, startPayment } = useCheckoutStore();

const handleCheckout = (item) => {
  setCheckoutItem(item); // pick product
  startPayment();        // open Razorpay checkout
};

  useEffect(() => {
    fetchCart(); // load cart when component mounts
  }, [fetchCart]);

  // Format to Indian Rupee
  const formatINR = (amount) =>
    amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });

  // Totals
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

 // Handle placing order
const handlePlaceOrder = () => {
  // Save the address in the format Profile.jsx expects
  const newAddress = {
    firstName: formData.firstName,
    lastName: formData.lastName,
    phone: formData.phone,
    email: formData.email,
    address: formData.address,
    country: formData.country,
    city: formData.city,
    state: formData.state,
    zip: formData.zip,
  };
  addAddress(newAddress);

  if (formData.paymentMode === "upi") {
    // Online payment via Razorpay
    const orderItem = {
      id: "checkout_total",
      name: "Order Payment",
      price: total,
      image: cart[0]?.image || "/logo.png",
    };
    handleCheckout(orderItem);
  } else if (formData.paymentMode === "cod") {
    // Cash on Delivery
    placeOrder();
    alert("✅ Order placed successfully with Cash on Delivery!");
  } else {
    alert("⚠️ Please select a payment mode.");
  }
};


  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handlePlaceOrder();
      }}
      className="min-h-screen bg-white flex flex-col items-center py-10"
    >
      <h1 className="text-3xl font-semibold mb-10">Check Out</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl px-4">
        {/* Left side */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="border border-gray-300 rounded-lg p-7">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={(e) => updateForm(e.target.name, e.target.value)}
                placeholder="First name"
                required
                className="border border-gray-300 rounded-md p-2 w-full mt-4"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={(e) => updateForm(e.target.name, e.target.value)}
                placeholder="Last name"
                required
                className="border border-gray-300 rounded-md p-2 w-full mt-4"
              />
            </div>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={(e) => updateForm(e.target.name, e.target.value)}
              placeholder="Phone number"
              required
              className="border border-gray-300 rounded-md p-2 w-full mt-6"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => updateForm(e.target.name, e.target.value)}
              placeholder="Your Email"
              required
              className="border border-gray-300 rounded-md p-2 w-full mt-6"
            />
          </div>

          {/* Shipping Address */}
          <div className="border border-gray-300 rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={(e) => updateForm(e.target.name, e.target.value)}
              placeholder="Street Address"
              required
              className="border border-gray-300 rounded-md p-2 w-full mb-4"
            />
            <select
              name="country"
              value={formData.country}
              onChange={(e) => updateForm(e.target.name, e.target.value)}
              required
              className="border border-gray-300 rounded-md p-2 w-full mb-4"
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={(e) => updateForm(e.target.name, e.target.value)}
              placeholder="Town / City"
              required
              className="border border-gray-300 rounded-md p-2 w-full mb-4"
            />
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={(e) => updateForm(e.target.name, e.target.value)}
                placeholder="State"
                required
                className="border border-gray-300 rounded-md p-2 w-full"
              />
              <input
                type="text"
                name="zip"
                value={formData.zip}
                onChange={(e) => updateForm(e.target.name, e.target.value)}
                placeholder="Zip Code"
                required
                className="border border-gray-300 rounded-md p-2 w-full"
              />
            </div>
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                name="billingDifferent"
                checked={formData.billingDifferent}
                onChange={(e) => updateForm(e.target.name, e.target.checked)}
                className="w-4 h-4"
              />
              <span>Use a different billing address (optional)</span>
            </label>
          </div>
        </div>

        {/* Right side */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="border border-gray-300 rounded-lg p-6 -mt-0.5 h-73">
            <h2 className="text-lg font-semibold mb-4">Order summary</h2>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between mb-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-14 object-contain border border-gray-300 rounded-md"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Color: {item.color}</p>
                    <div className="flex items-center mt-2 border border-gray-300 rounded-md w-fit">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, "decrease")}
                        className="px-2 py-1"
                      >
                        -
                      </button>
                      <span className="px-3 border-x border-gray-300">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, "increase")}
                        className="px-2 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <p className="font-medium">
                  {formatINR(item.price * item.quantity)}
                </p>
              </div>
            ))}

            <div className="border-t border-gray-300 mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>
          </div>

          {/* Payment Mode */}
          <div className="border border-gray-300 rounded-lg p-6 mt-6 h-85">
            <h2 className="text-lg font-semibold mb-4">Payment mode</h2>
            <div className="space-y-4">
              <label className="flex items-center space-x-3 p-3 cursor-pointer mt-9">
                <input
                  type="radio"
                  name="paymentMode"
                  value="upi"
                  checked={formData.paymentMode === "upi"}
                  onChange={(e) => updateForm(e.target.name, e.target.value)}
                  required
                  className="w-4 h-4"
                />
                <span className="flex items-center space-x-2">
                  <img src="/UPI.jpg" alt="upi" className="w-6 h-6" />
                  <span>Online Payment</span>
                </span>
              </label>
              <label className="flex items-center space-x-3 p-3 cursor-pointer mt-9">
                <input
                  type="radio"
                  name="paymentMode"
                  value="cod"
                  checked={formData.paymentMode === "cod"}
                  onChange={(e) => updateForm(e.target.name, e.target.value)}
                  required
                  className="w-4 h-4"
                />
                <span className="flex items-center space-x-2">
                  <img src="/COD.jpg" alt="cod" className="w-6 h-6" />
                  <span>Cash On Delivery</span>
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Place Order */}
      <div className="w-full max-w-6xl px-4 mt-10">
        <button type="submit" className="px-4 py-2 bg-blue-950 text-white rounded w-full">
          Place Order
        </button>
      </div>
    </form>
  );
}
