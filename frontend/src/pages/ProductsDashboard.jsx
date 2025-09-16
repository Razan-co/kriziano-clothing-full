import React, { useEffect, useState } from "react";
import {
  FaBox,
  FaTags,
  FaChevronDown,
  FaChevronRight,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import useProductDashStore from "../store/useProductDashStore";

export default function ProductsDashboard() {
  const [openOrders, setOpenOrders] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { products, fetchProducts, loading, error } = useProductDashStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen md:h-auto w-60 bg-white border-r border-gray-200 p-4 z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        {/* Close button only for mobile */}
        <div className="flex justify-between items-center md:hidden mb-6">
          <h2 className="text-lg font-bold">Admin</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            <FaTimes size={18} />
          </button>
        </div>

        <h2 className="hidden md:block text-lg sm:text-xl font-bold mb-6">
          Admin
        </h2>

        <nav className="space-y-2">
          <div>
            <Link
              to="/ordersdash"
              onClick={() => setOpenOrders(!openOrders)}
              className="flex items-center justify-between w-full px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              <span className="flex items-center gap-2">
                <FaBox /> Orders
              </span>
              {openOrders ? (
                <FaChevronDown className="w-3 h-3" />
              ) : (
                <FaChevronRight className="w-3 h-3" />
              )}
            </Link>
          </div>
          <Link
            to="/productsdash"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <FaTags /> Products
          </Link>
          <Link
            to="/add-productdash"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <FaTags /> Add Products
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        {/* Header with hamburger + title */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            <FaBars size={20} />
          </button>
          <h1 className="text-xl font-semibold">Products</h1>
        </div>

        {loading && <p>Loading products...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {/* Responsive product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded-lg shadow-sm flex flex-col sm:flex-row gap-4"
            >
              <img
                src={product.img || product.image_url}
                alt={product.title || product.name}
                className="w-full sm:w-40 h-40 object-cover rounded"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold">
                    {product.title || product.name}
                  </h2>
                  <p className="text-gray-600">{product.description}</p>
                </div>
                <div>
                  <p className="text-lg font-bold mb-3">₹ {product.price}</p>

                  {/* Colors */}
                  {product.colors && (
                    <div className="flex gap-2 mb-3">
                      {product.colors.split(",").map((color, i) => (
                        <span
                          key={i}
                          className="w-5 h-5 rounded-full border"
                          style={{ backgroundColor: color }}
                        ></span>
                      ))}
                    </div>
                  )}

                  {/* Sizes */}
                  {product.sizes && (
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {product.sizes.split(",").map((size, i) => (
                        <button
                          key={i}
                          className="px-3 py-1 border rounded text-sm"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
