import React, { useState, useEffect } from "react";
import {
  FaBox,
  FaTags,
  FaChevronDown,
  FaChevronRight,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import useOrderStore from "../store/useOrderDashStore";

const statusColors = {
  Delivered: "text-green-600",
  Pending: "text-yellow-500",
  Cancelled: "text-red-500",
};

export default function OrdersDashboard() {
  const [openOrders, setOpenOrders] = useState(true);
  const [filter, setFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { orders, fetchOrdersByStatus, updateOrderStatus } = useOrderStore();

  useEffect(() => {
    fetchOrdersByStatus("All"); // initial load
  }, [fetchOrdersByStatus]);

  const handleFilterClick = (status) => {
    setFilter(status);
    fetchOrdersByStatus(status);
  };

  const handleStatusChange = (id, newStatus) => {
    updateOrderStatus(id, newStatus);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen md:h-auto w-60 bg-white border-r border-gray-200 p-4 z-40 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        {/* Mobile Close */}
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
            <button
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
            </button>

            {openOrders && (
              <div className="ml-4 md:ml-6 mt-2 space-y-1 text-sm text-gray-600">
                {["All", "Delivered", "Pending", "Cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleFilterClick(status)}
                    className={`block text-left mb-2 w-full hover:text-gray-900 ${
                      filter === status ? "font-semibold text-gray-900" : ""
                    }`}
                  >
                    {status === "All" ? "All Orders" : status}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/productsdash"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <FaTags /> <span>Products</span>
          </Link>
          <Link
            to="/add-productdash"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <FaTags /> <span>Add Products</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            <FaBars size={20} />
          </button>
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
            {filter === "All" ? "All Orders" : `${filter} Orders`}
          </h2>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-left text-xs sm:text-sm md:text-base">
            <thead className="bg-gray-100 text-gray-600 uppercase text-[10px] sm:text-xs md:text-sm">
              <tr>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Product</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Order ID</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Date</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Customer</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Status</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 text-[11px] sm:text-sm md:text-base`}
                  >
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      {order.product}
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      {order.id}
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      {order.date}
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 flex items-center gap-2">
                      {order.customer?.avatar && (
                        <img
                          src={order.customer.avatar}
                          alt={order.customer.name}
                          className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full"
                        />
                      )}
                      <span className="truncate max-w-[80px] sm:max-w-[120px] md:max-w-[180px]">
                        {order.customer?.name}
                      </span>
                    </td>
                    <td className={`px-2 sm:px-3 md:px-4 py-2 sm:py-3 font-medium`}>
                      <select
                        className={`bg-transparent outline-none cursor-pointer ${
                          statusColors[order.status] || ""
                        }`}
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        {["Delivered", "Pending", "Cancelled"].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      {order.amount}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4 text-gray-500 text-xs sm:text-sm md:text-base"
                  >
                    No {filter} Orders Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
