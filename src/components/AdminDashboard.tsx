"use client";

import { useState } from "react";
import { Package, ShoppingCart, Users, Plus, Edit, Trash, X, Loader2 } from "lucide-react";

export default function AdminDashboard({ products, orders, users }: { products: any[], orders: any[], users: any[] }) {
  const [activeTab, setActiveTab] = useState("products");
  const [localProducts, setLocalProducts] = useState(products);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "Style",
    fileUrl: "",
    coverImageUrl: "",
    demoAudioUrl: ""
  });

  const openModal = (product: any = null) => {
    if (product) {
      setEditingId(product._id);
      setFormData({
        title: product.title,
        description: product.description,
        price: product.price.toString(),
        category: product.category,
        fileUrl: product.fileUrl || "",
        coverImageUrl: product.coverImageUrl || "",
        demoAudioUrl: product.demoAudioUrl || ""
      });
    } else {
      setEditingId(null);
      setFormData({ title: "", description: "", price: "", category: "Style", fileUrl: "", coverImageUrl: "", demoAudioUrl: "" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Auto-fill a dummy file URL if left empty for convenience
    const submissionData = {
      ...formData,
      price: Number(formData.price),
      fileUrl: formData.fileUrl || "https://example.com/download/dummy.zip"
    };

    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionData),
      });

      if (res.ok) {
        const savedProduct = await res.json();
        if (editingId) {
          setLocalProducts(localProducts.map(p => p._id === editingId ? savedProduct : p));
        } else {
          setLocalProducts([savedProduct, ...localProducts]);
        }
        closeModal();
      } else {
        const err = await res.json();
        alert(`Error: ${err.error}`);
      }
    } catch (error) {
      alert("Failed to save product.");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
        if (res.ok) {
          setLocalProducts(localProducts.filter(p => p._id !== id));
        } else {
          alert("Failed to delete product");
        }
      } catch (error) {
        alert("Delete failed");
      }
    }
  };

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
            <span className="font-medium">Products ({localProducts.length})</span>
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
          <div className="bg-card border border-border rounded-2xl p-6 relative">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Package className="w-6 h-6 text-primary" /> Manage Products
              </h2>
              <button 
                onClick={() => openModal()}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg"
              >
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
                  {localProducts.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-500">No products found. Add one to get started.</td>
                    </tr>
                  ) : localProducts.map((product) => (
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
                        <button onClick={() => openModal(product)} className="p-2 text-gray-400 hover:text-primary transition-colors inline-block">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(product._id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors inline-block">
                          <Trash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Product Modal overlay */}
            {isModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <div className="bg-card w-full max-w-2xl border border-border rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
                  <div className="flex justify-between items-center p-6 border-b border-border">
                    <h3 className="text-xl font-bold text-white">
                      {editingId ? "Edit Product" : "Publish New Product"}
                    </h3>
                    <button onClick={closeModal} className="text-gray-400 hover:text-white transition">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-6 overflow-y-auto">
                    <form id="productForm" onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                          <input 
                            required 
                            type="text" 
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            value={formData.title} 
                            onChange={e => setFormData({...formData, title: e.target.value})} 
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                          <textarea 
                            required 
                            rows={3}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary resize-none"
                            value={formData.description} 
                            onChange={e => setFormData({...formData, description: e.target.value})} 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">Price (₹)</label>
                          <input 
                            required 
                            type="number" 
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            value={formData.price} 
                            onChange={e => setFormData({...formData, price: e.target.value})} 
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                          <select 
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            value={formData.category} 
                            onChange={e => setFormData({...formData, category: e.target.value})}
                          >
                            <option value="Style">Style</option>
                            <option value="Pack">Pack</option>
                            <option value="Tone">Tone</option>
                            <option value="Course">Course</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-300 mb-1">Download File URL / Google Drive Link (Optional for now)</label>
                          <input 
                            type="text" 
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            value={formData.fileUrl} 
                            onChange={e => setFormData({...formData, fileUrl: e.target.value})} 
                            placeholder="https://your-cloud-storage.com/file.zip"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-300 mb-1">Demo Audio URL (Optional)</label>
                          <input 
                            type="text" 
                            className="w-full bg-background border border-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                            value={formData.demoAudioUrl} 
                            onChange={e => setFormData({...formData, demoAudioUrl: e.target.value})} 
                            placeholder="https://your-storage.com/demo.mp3"
                          />
                        </div>
                      </div>
                    </form>
                  </div>

                  <div className="p-6 border-t border-border flex justify-end gap-3 bg-card/50">
                    <button type="button" onClick={closeModal} className="px-5 py-2.5 rounded-lg font-medium text-gray-300 hover:bg-white/5 transition-colors">
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      form="productForm" 
                      disabled={loading}
                      className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center min-w-[120px]"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : editingId ? "Save Changes" : "Publish"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Existing activeTab === "orders" and "users" rendering below */}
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
