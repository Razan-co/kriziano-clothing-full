import React, { useState } from "react";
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

export default function AddProductFormDashboard() {
  const [openOrders, setOpenOrders] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const addProduct = useProductDashStore((state) => state.addProduct);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    colors: "",
    sizes: "",
    description: "",
    image: null,
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setProduct({ ...product, [name]: files[0] });
    else setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProduct(product);

    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
      setProduct({
        name: "",
        price: "",
        colors: "",
        sizes: "",
        description: "",
        image: null,
      });
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto w-60 bg-white border-r border-gray-200 p-4 z-40 transform ${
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
      <main className="flex-1 p-4 sm:p-6 relative">
        {/* Header with hamburger + title */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            <FaBars size={20} />
          </button>
          <h1 className="text-xl font-semibold">Add Product</h1>
        </div>

        <div className="max-w-4xl bg-white rounded-lg shadow-md p-4 sm:p-6 mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Image Upload */}
              <div className="w-full md:w-1/3 flex items-center justify-center border rounded-lg bg-gray-100 h-40 md:h-56">
                <label className="flex flex-col items-center justify-center cursor-pointer w-full h-full">
                  {product.image ? (
                    <img
                      src={URL.createObjectURL(product.image)}
                      alt="preview"
                      className="h-full w-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <span>Upload Image</span>
                    </div>
                  )}
                  <input
                    type="file"
                    name="image"
                    className="hidden"
                    onChange={handleChange}
                  />
                </label>
              </div>

              {/* Inputs */}
              <div className="w-full md:w-2/3 space-y-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={product.name}
                  onChange={handleChange}
                  className="w-full border rounded-md p-2"
                  required
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={product.price}
                  onChange={handleChange}
                  className="w-full border rounded-md p-2"
                  required
                />
                <input
                  type="text"
                  name="colors"
                  placeholder="Colors (comma separated)"
                  value={product.colors}
                  onChange={handleChange}
                  className="w-full border rounded-md p-2"
                />
                <input
                  type="text"
                  name="sizes"
                  placeholder="Sizes (comma separated)"
                  value={product.sizes}
                  onChange={handleChange}
                  className="w-full border rounded-md p-2"
                />
              </div>
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={product.description}
              onChange={handleChange}
              className="w-full border rounded-md p-3 h-28"
            />

            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <button
                type="submit"
                className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700"
              >
                Add Product
              </button>
              <button
                type="button"
                className="bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600"
                onClick={() =>
                  setProduct({
                    name: "",
                    price: "",
                    colors: "",
                    sizes: "",
                    description: "",
                    image: null,
                  })
                }
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Success Popup */}
        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
            <div className="bg-white rounded-lg shadow-xl p-8 text-center w-72 sm:w-80">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-[#1F4B43] w-14 h-14 rounded-full flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-gray-800 text-base sm:text-lg font-medium">
                Product Added Successfully!
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
