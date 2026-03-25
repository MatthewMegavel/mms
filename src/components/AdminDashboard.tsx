"use client";

import { useState } from "react";
import { Package, ShoppingCart, Users, Plus, Edit, Trash, Download } from "lucide-react";

export default function AdminDashboard({ products, orders, users }: { products: any[], orders: any[], users: any[] }) {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 shrink-0">
        <div className="bg-card border border-border rounded-xl overflow-hidden sticky top-24">
          <button
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === "products" ? "bg-primary/10 text-primary border-l-4 border-primary" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
          >
            <Package className="w-5 h-5" />
            <span className="font-medium">Products ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === "orders" ? "bg-primary/10 text-primary border-l-4 border-primary" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-medium">Orders ({orders.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${activeTab === "users" ? "bg-primary/10 text-primary border-l-4 border-primary" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Users ({users.length})</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        {activeTab === "products" && (
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Package className="w-6 h-6 text-primary" /> Manage Products
              </h2>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Product
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-gray-400 text-sm uppercase tracking-wider">
                    <th className="pb-3 pr-4 font-medium">Product</th>
                    <th className="pb-3 px-4 font-medium">Category</th>
                    <th className="pb-3 px-4 font-medium">Price</th>
                    <th className="pb-3 pl-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-500">No products found. Add one to get started.</td>
                    </tr>
                  ) : products.map((product) => (
                    <tr key={product._id} className="hover:bg-background/50 transition-colors group">
                      <td className="py-4 pr-4">
                        <div className="font-medium text-white">{product.title}</div>
                        <div className="text-xs text-gray-500 line-clamp-1">{product.description}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-xs font-bold text-primary tracking-wider uppercase px-2 py-1 bg-primary/10 rounded">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-semibold text-white">₹{product.price}</td>
                      <td className="py-4 pl-4 text-right space-x-2">
                        <button className="p-2 text-gray-400 hover:text-primary transition-colors inline-block"><Edit className="w-4 h-4" /></button>
                        <button className="p-2 text-gray-400 hover:text-red-500 transition-colors inline-block"><Trash className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-primary" /> Recent Orders
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-gray-400 text-sm uppercase tracking-wider">
                    <th className="pb-3 pr-4 font-medium">Order ID</th>
                    <th className="pb-3 px-4 font-medium">Customer</th>
                    <th className="pb-3 px-4 font-medium">Amount</th>
                    <th className="pb-3 px-4 font-medium">Status</th>
                    <th className="pb-3 pl-4 font-medium text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">No orders found.</td>
                    </tr>
                  ) : orders.map((order) => (
                    <tr key={order._id} className="hover:bg-background/50 transition-colors">
                      <td className="py-4 pr-4 font-mono text-sm text-gray-400">{order._id.slice(-8)}</td>
                      <td className="py-4 px-4 text-white">{order.user?.name || "Unknown User"}</td>
                      <td className="py-4 px-4 font-semibold text-white">₹{order.totalAmount}</td>
                      <td className="py-4 px-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${
                          order.paymentStatus === "completed" ? "bg-green-500/10 text-green-500" :
                          order.paymentStatus === "pending" ? "bg-yellow-500/10 text-yellow-500" :
                          "bg-red-500/10 text-red-500"
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right text-gray-400 text-sm">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" /> Registered Users
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-gray-400 text-sm uppercase tracking-wider">
                    <th className="pb-3 pr-4 font-medium">Name</th>
                    <th className="pb-3 px-4 font-medium">Email</th>
                    <th className="pb-3 px-4 font-medium">Role</th>
                    <th className="pb-3 pl-4 font-medium text-right">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-background/50 transition-colors">
                      <td className="py-4 pr-4 text-white font-medium flex items-center gap-2">
                        {user.role === "admin" && <Users className="w-4 h-4 text-primary" />}
                        {user.name}
                      </td>
                      <td className="py-4 px-4 text-gray-400">{user.email}</td>
                      <td className="py-4 px-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${
                          user.role === "admin" ? "bg-primary/20 text-primary border border-primary/30" : "bg-gray-800 text-gray-300"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right text-gray-400 text-sm">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
