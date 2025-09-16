import React, { useEffect } from "react";
import useOrderStore from "../store/useOrderStore";

export default function MyOrder() {
  const { orders, loading, error, fetchOrders } = useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  if (loading) return <p className="text-center">Loading orders...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (orders.length === 0) return <p className="text-center">No orders found.</p>;

  return (
    <div className="space-y-4">
      {orders.map((order, index) => (
        <div key={index} className="p-4 border rounded-lg bg-white shadow">
          <div className="flex justify-between">
            <p className="font-semibold">Order #{order._id}</p>
            <p className="text-gray-600">{order.status}</p>
          </div>
          <p className="text-gray-700 mt-2">Total: ₹{order.totalAmount}</p>
          <p className="text-gray-500 text-sm">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
