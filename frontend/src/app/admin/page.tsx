"use client";
import { useState, useEffect, useCallback } from "react";
import {
  Sparkles, Package, ShoppingBag, TrendingUp, Edit2, Save, X,
  Trash2, CheckCircle, Clock, Truck, Star, RefreshCw, Eye, EyeOff,
  Plus, Minus, AlertCircle, BarChart3, LogOut
} from "lucide-react";
import { apiFetch } from "@/lib/api-client";
import type { Product, Order } from "@/types/domain";

type Stats = { total: number; revenue: number; pending: number; delivered: number };

const STATUS_CONFIG: Record<Order["status"], { label: string; color: string; bg: string; icon: typeof Clock }> = {
  pending:   { label: "Pending",   color: "text-amber-600",  bg: "bg-amber-50 border-amber-200",   icon: Clock },
  confirmed: { label: "Confirmed", color: "text-blue-600",   bg: "bg-blue-50 border-blue-200",     icon: CheckCircle },
  shipped:   { label: "Shipped",   color: "text-purple-600", bg: "bg-purple-50 border-purple-200", icon: Truck },
  delivered: { label: "Delivered", color: "text-green-600",  bg: "bg-green-50 border-green-200",   icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "text-red-600",    bg: "bg-red-50 border-red-200",       icon: X },
};

const ORDER_STATUSES: Order["status"][] = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminPage() {
  const [tab, setTab] = useState<"dashboard" | "product" | "orders">("dashboard");
  const [product, setProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<Partial<Product>>({});
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | Order["status"]>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState("");

  const login = async () => {
    setPwError("");
    try {
      const response = await apiFetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (!response.ok) throw new Error("Incorrect password");
      setAuthenticated(true);
      setPw("");
    } catch {
      setPwError("Incorrect password");
    }
  };

  const loadData = useCallback(async () => {
    const [pr, or] = await Promise.all([
      apiFetch("/api/products").then((r) => r.json()),
      apiFetch("/api/orders").then((r) => r.json()),
    ]);
    setProduct(pr);
    setOrders(or.orders);
    setStats(or.stats);
  }, []);

  useEffect(() => {
    if (authenticated) loadData();
  }, [authenticated, loadData]);

  /* ---- AUTH ---- */
  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(135deg,#fff1f3,#fdf2f8,#fff8f0)" }}>
        <div className="bg-white rounded-3xl shadow-beauty p-8 sm:p-10 w-full max-w-sm border border-rose-100">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-500 text-sm mt-1">Wellness Beauty</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <input type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm"
                placeholder="Enter admin password"
                value={pw} onChange={(e) => setPw(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && void login()} />
              {pwError && <p className="text-red-500 text-xs mt-1">{pwError}</p>}
            </div>
            <button
              onClick={() => void login()}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all"
              style={{ background: "linear-gradient(135deg,#f43f6a,#ec4899)" }}>
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---- SAVE PRODUCT ---- */
  const saveProduct = async () => {
    setSaving(true);
    try {
      const res = await apiFetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      const updated = await res.json();
      setProduct(updated);
      setEditMode(false);
      setSaveMsg("Saved successfully!");
      setTimeout(() => setSaveMsg(""), 3000);
    } finally {
      setSaving(false);
    }
  };

  /* ---- UPDATE ORDER STATUS ---- */
  const updateStatus = async (id: string, status: Order["status"]) => {
    await apiFetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await loadData();
  };

  /* ---- DELETE ORDER ---- */
  const deleteOrder = async (id: string) => {
    await apiFetch(`/api/orders/${id}`, { method: "DELETE" });
    setOrders((prev) => prev.filter((o) => o.id !== id));
    setDeleteId(null);
    await loadData();
  };

  const filteredOrders = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  /* ---- RENDER ---- */
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-gray-900 text-sm">Wellness Beauty</span>
              <span className="ml-2 text-xs text-gray-400">Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={loadData} className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition" title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={() => { void apiFetch("/api/admin/logout", { method: "POST" }); setAuthenticated(false); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm text-gray-500 hover:bg-gray-100 transition">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Nav tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: BarChart3 },
            { id: "product", label: "Product", icon: Package },
            { id: "orders", label: "Orders", icon: ShoppingBag },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as typeof tab)}
              className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors ${
                tab === id
                  ? "border-rose-500 text-rose-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200"
              }`}>
              <Icon className="w-4 h-4" />
              {label}
              {id === "orders" && stats && stats.pending > 0 && (
                <span className="ml-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {stats.pending}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {saveMsg && (
          <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
            <CheckCircle className="w-4 h-4" /> {saveMsg}
          </div>
        )}

        {/* ======== DASHBOARD ======== */}
        {tab === "dashboard" && stats && product && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", value: `PKR ${stats.revenue.toLocaleString()}`, icon: TrendingUp, color: "from-rose-500 to-pink-600", sub: "All confirmed orders" },
                { label: "Total Orders", value: stats.total, icon: ShoppingBag, color: "from-violet-500 to-purple-600", sub: "Since launch" },
                { label: "Pending Orders", value: stats.pending, icon: Clock, color: "from-amber-500 to-orange-500", sub: "Need attention" },
                { label: "Delivered", value: stats.delivered, icon: CheckCircle, color: "from-emerald-500 to-teal-500", sub: "Successfully delivered" },
              ].map((k) => (
                <div key={k.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center mb-4`}>
                    <k.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs font-medium text-gray-500 mb-1">{k.label}</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900">{k.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{k.sub}</p>
                </div>
              ))}
            </div>

            {/* Product quick view */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Product Status</h2>
                <button onClick={() => setTab("product")} className="text-sm text-rose-500 hover:text-rose-600 font-medium">Edit →</button>
              </div>
              <div className="grid sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <p className="text-xs text-gray-400 mb-1">Name</p>
                  <p className="font-semibold text-gray-800">{product.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Price</p>
                  <p className="font-bold text-rose-600">PKR {product.price.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Stock</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${product.stock < 10 ? "bg-red-50 text-red-600 border border-red-200" : "bg-green-50 text-green-600 border border-green-200"}`}>
                    {product.stock < 10 && <AlertCircle className="w-3 h-3" />}
                    {product.stock} units
                  </span>
                </div>
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Recent Orders</h2>
                <button onClick={() => setTab("orders")} className="text-sm text-rose-500 hover:text-rose-600 font-medium">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {["Order ID", "Customer", "Amount", "Status", "Date"].map((h) => (
                        <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.slice(0, 5).map((o) => {
                      const sc = STATUS_CONFIG[o.status];
                      return (
                        <tr key={o.id} className="hover:bg-gray-50/50 transition">
                          <td className="px-4 py-3 font-mono text-xs font-bold text-gray-700">{o.id}</td>
                          <td className="px-4 py-3">
                            <p className="text-sm font-medium text-gray-800">{o.customerName}</p>
                            <p className="text-xs text-gray-400">{o.customerPhone}</p>
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900">PKR {o.totalPrice.toLocaleString()}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${sc.bg} ${sc.color}`}>
                              {sc.label}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-400">
                            {new Date(o.createdAt).toLocaleDateString("en-PK")}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======== PRODUCT EDITOR ======== */}
        {tab === "product" && product && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
              {!editMode ? (
                <button onClick={() => { setEditMode(true); setEditData({ ...product }); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm text-white transition"
                  style={{ background: "linear-gradient(135deg,#f43f6a,#ec4899)" }}>
                  <Edit2 className="w-4 h-4" /> Edit Product
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setEditMode(false)} className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                  <button onClick={saveProduct} disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm text-white transition disabled:opacity-70"
                    style={{ background: "linear-gradient(135deg,#f43f6a,#ec4899)" }}>
                    {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              )}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Basic Information</h2>
                {[
                  { key: "name", label: "Product Name", type: "text" },
                  { key: "tagline", label: "Tagline", type: "text" },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
                    {editMode ? (
                      <input type={type} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm"
                        value={(editData as Record<string, unknown>)[key] as string || ""}
                        onChange={(e) => setEditData({ ...editData, [key]: e.target.value })} />
                    ) : (
                      <p className="text-gray-800 text-sm">{(product as Record<string, unknown>)[key] as string}</p>
                    )}
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Description</label>
                  {editMode ? (
                    <textarea className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm h-32 resize-none"
                      value={editData.description || ""}
                      onChange={(e) => setEditData({ ...editData, description: e.target.value })} />
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">How To Use</label>
                  {editMode ? (
                    <textarea className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm h-24 resize-none"
                      value={editData.howToUse || ""}
                      onChange={(e) => setEditData({ ...editData, howToUse: e.target.value })} />
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed">{product.howToUse}</p>
                  )}
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                  <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Pricing & Stock</h2>
                  {[
                    { key: "price", label: "Selling Price (PKR)", min: 0 },
                    { key: "originalPrice", label: "Original Price (PKR)", min: 0 },
                    { key: "stock", label: "Stock Quantity", min: 0 },
                  ].map(({ key, label, min }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
                      {editMode ? (
                        <div className="flex items-center gap-2">
                          <button onClick={() => setEditData({ ...editData, [key]: Math.max(min, ((editData as Record<string, number>)[key] || 0) - (key === "stock" ? 1 : 100)) })}
                            className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <input type="number" min={min}
                            className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm text-center font-semibold"
                            value={(editData as Record<string, number>)[key] || 0}
                            onChange={(e) => setEditData({ ...editData, [key]: +e.target.value })} />
                          <button onClick={() => setEditData({ ...editData, [key]: ((editData as Record<string, number>)[key] || 0) + (key === "stock" ? 1 : 100) })}
                            className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      ) : (
                        <p className={`text-lg font-bold ${key === "price" ? "text-rose-600" : "text-gray-800"}`}>
                          {key === "stock" ? product.stock : `PKR ${(product as unknown as Record<string, number>)[key]?.toLocaleString()}`}
                        </p>
                      )}
                    </div>
                  ))}
                  {editMode && (
                    <div className="pt-2 rounded-xl bg-rose-50 border border-rose-100 p-3 text-sm text-rose-700">
                      Discount: {Math.round(((editData.originalPrice! - editData.price!) / editData.originalPrice!) * 100)}% off
                    </div>
                  )}
                </div>

                {/* Rating & Status */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                  <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Rating & Status</h2>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-amber-400" fill="currentColor" />
                      ))}
                    </div>
                    <span className="font-bold text-gray-900">{product.rating}</span>
                    <span className="text-gray-500 text-sm">({product.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-sm font-medium text-gray-700">Product Active (visible on site)</span>
                    {editMode ? (
                      <button onClick={() => setEditData({ ...editData, isActive: !editData.isActive })}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${editData.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {editData.isActive ? <><Eye className="w-3.5 h-3.5" /> Visible</> : <><EyeOff className="w-3.5 h-3.5" /> Hidden</>}
                      </button>
                    ) : (
                      <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${product.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {product.isActive ? <><Eye className="w-3.5 h-3.5" />Active</> : <><EyeOff className="w-3.5 h-3.5" />Inactive</>}
                      </span>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Badge</label>
                    {editMode ? (
                      <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm"
                        value={editData.badge || ""}
                        onChange={(e) => setEditData({ ...editData, badge: e.target.value })} />
                    ) : (
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)", color: "white" }}>
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100 mb-4">Benefits</h2>
                {editMode ? (
                  <div className="space-y-2">
                    {(editData.benefits || []).map((b, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input className="flex-1 px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm"
                          value={b}
                          onChange={(e) => {
                            const arr = [...(editData.benefits || [])];
                            arr[i] = e.target.value;
                            setEditData({ ...editData, benefits: arr });
                          }} />
                        <button onClick={() => setEditData({ ...editData, benefits: (editData.benefits || []).filter((_, j) => j !== i) })}
                          className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button onClick={() => setEditData({ ...editData, benefits: [...(editData.benefits || []), ""] })}
                      className="flex items-center gap-2 text-rose-500 text-sm font-medium hover:text-rose-600 mt-2">
                      <Plus className="w-4 h-4" /> Add Benefit
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {product.benefits.map((b, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: "linear-gradient(135deg,#f43f6a,#ec4899)" }}>
                          <span className="text-white text-[8px] font-bold">✓</span>
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Ingredients */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100 mb-4">Ingredients</h2>
                {editMode ? (
                  <div className="space-y-2">
                    {(editData.ingredients || []).map((ing, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input className="flex-1 px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-300 text-sm"
                          value={ing}
                          onChange={(e) => {
                            const arr = [...(editData.ingredients || [])];
                            arr[i] = e.target.value;
                            setEditData({ ...editData, ingredients: arr });
                          }} />
                        <button onClick={() => setEditData({ ...editData, ingredients: (editData.ingredients || []).filter((_, j) => j !== i) })}
                          className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button onClick={() => setEditData({ ...editData, ingredients: [...(editData.ingredients || []), ""] })}
                      className="flex items-center gap-2 text-rose-500 text-sm font-medium hover:text-rose-600 mt-2">
                      <Plus className="w-4 h-4" /> Add Ingredient
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-xs font-medium text-rose-700">
                        🌿 {ing}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======== ORDERS ======== */}
        {tab === "orders" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {(["all", ...ORDER_STATUSES] as const).map((s) => (
                  <button key={s} onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                      statusFilter === s
                        ? "bg-rose-500 text-white border-rose-500"
                        : "bg-white text-gray-600 border-gray-200 hover:border-rose-200 hover:text-rose-500"
                    }`}>
                    {s === "all" ? `All (${orders.length})` : STATUS_CONFIG[s].label}
                    {s !== "all" && ` (${orders.filter((o) => o.status === s).length})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                  <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500">No orders found</p>
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const sc = STATUS_CONFIG[order.status];
                  return (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                      <div className="p-5">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${sc.bg}`}>
                              <sc.icon className={`w-5 h-5 ${sc.color}`} />
                            </div>
                            <div>
                              <div className="flex items-center gap-3 flex-wrap">
                                <span className="font-mono text-sm font-bold text-gray-800">{order.id}</span>
                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${sc.bg} ${sc.color}`}>
                                  {sc.label}
                                </span>
                              </div>
                              <p className="font-semibold text-gray-900 mt-1">{order.customerName}</p>
                              <p className="text-sm text-gray-500">{order.customerPhone}</p>
                              {order.customerEmail && <p className="text-sm text-gray-400">{order.customerEmail}</p>}
                              <p className="text-sm text-gray-500 mt-1">📍 {order.customerAddress}</p>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-bold text-gray-900">PKR {order.totalPrice.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{order.quantity} bottle{order.quantity > 1 ? "s" : ""}</p>
                            <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString("en-PK", { day:"numeric", month:"short", year:"numeric" })}</p>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 font-medium">Update Status:</span>
                            <select
                              value={order.status}
                              onChange={(e) => updateStatus(order.id, e.target.value as Order["status"])}
                              className="text-xs font-semibold rounded-lg border border-gray-200 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white">
                              {ORDER_STATUSES.map((s) => (
                                <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                              ))}
                            </select>
                          </div>
                          <button
                            onClick={() => setDeleteId(order.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-red-500 bg-red-50 border border-red-100 hover:bg-red-100 transition">
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </main>

      {/* Delete confirm modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-center font-bold text-gray-900 mb-2">Delete Order?</h3>
            <p className="text-center text-sm text-gray-500 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                Cancel
              </button>
              <button onClick={() => deleteOrder(deleteId)} className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
