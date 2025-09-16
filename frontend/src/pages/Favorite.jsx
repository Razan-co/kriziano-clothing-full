// src/pages/Favorite.jsx
import React, { useEffect } from "react";
import { FaUndo, FaLock, FaTruck, FaBoxOpen, FaTrash } from "react-icons/fa";
import useFavoriteStore from "../store/useFavoriteStore";

export default function Favorite() {
  const {
    favorites,
    fetchFavorites,
    removeFromFavorite,
    updateQuantity,
    loading,
    error,
  } = useFavoriteStore();

  // Fetch favorites on mount
  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  // Increase quantity
  const increaseQty = (id, quantity) => {
    updateQuantity(id, quantity + 1);
  };

  // Decrease quantity
  const decreaseQty = (id, quantity) => {
    if (quantity > 1) updateQuantity(id, quantity - 1);
  };

  return (
    <div className="bg-[#f9f9f3] min-h-screen flex flex-col items-center py-8">
      {/* Title */}
      <h1 className="text-3xl font-semibold mb-8">Favorite</h1>

      {/* Loading / Error */}
      {loading && <p className="text-gray-600">Loading favorites...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {/* Product List */}
      {!loading && favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((product) => {
            const total = product.price * product.quantity;
            return (
              <div
                key={product.id}
                className="w-60 bg-white shadow-md border border-gray-200 rounded-lg overflow-hidden"
              >
                {/* Product Image */}
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />

                {/* Product Info */}
                <div className="p-3">
                  <div className="flex justify-between items-center">
                    <h2 className="font-medium text-gray-800 text-sm">
                      {product.name}
                    </h2>
                    <button
                      onClick={() => removeFromFavorite(product.id)}
                      className="text-gray-500 hover:text-red-600 transition"
                    >
                      <FaTrash />
                    </button>
                  </div>

                  {/* Price */}
                  <p className="text-base font-semibold text-gray-700 mt-2">
                    ₹ {total.toLocaleString("en-IN")}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => decreaseQty(product.id, product.quantity)}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-2">{product.quantity}</span>
                    <button
                      onClick={() => increaseQty(product.id, product.quantity)}
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {/* Size Dropdown */}
                  <select
                    required
                    className="mt-3 w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-black focus:outline-none"
                  >
                    <option value="">Select Size</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>

                  {/* Add to Cart Button */}
                  <button className="mt-3 w-full flex items-center justify-center gap-2 bg-gray-800 text-white py-1.5 rounded hover:bg-black transition text-sm">
                    🛒 Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        !loading && <p className="text-gray-600 text-lg">No products found</p>
      )}
    </div>
  );
}
