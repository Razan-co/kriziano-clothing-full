// src/pages/Cart.jsx
import React, { useEffect } from "react";
import { FaTrashAlt, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";

export default function Cart() {
  const navigate = useNavigate();

  // ✅ Zustand store
  const { cart, fetchCart, removeFromCart, updateQty } = useCartStore();

  // ✅ Fetch cart items on mount
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // ✅ Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal; // no taxes

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-10">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section */}
          <div className="lg:col-span-2 space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-gray-600">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white shadow-md rounded-md p-4 flex items-center gap-6"
                >
                  {/* Product Image */}
                  <div className="w-36 h-36 overflow-hidden rounded">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-gray-500">{item.desc}</p>
                    <p className="font-medium mt-2">₹ {item.price}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Color: {item.color} &nbsp; Size: {item.size}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-4">
                      <button className="p-2 border rounded-full hover:bg-gray-100">
                        <FaHeart />
                      </button>
                      <select
                        className="border rounded px-3 py-1"
                        value={item.qty}
                        onChange={(e) => updateQty(item.id, e.target.value)}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Delete Icon */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Right Section */}
          <div className="space-y-6">
            <div className="bg-white shadow-md rounded-md p-4 space-y-3">
              <div className="flex justify-between">
                <p>Total Amount</p>
                <p>₹ {subtotal}</p>
              </div>
              <hr />
              <div className="flex justify-between font-semibold">
                <p>Total</p>
                <p>₹ {total}</p>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() =>
                navigate("/checkout", {
                  state: { subtotal, total }, // ✅ pass amounts
                })
              }
              className="w-full bg-gray-800 text-white py-3 font-semibold hover:bg-gray-900"
            >
              Continue to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
