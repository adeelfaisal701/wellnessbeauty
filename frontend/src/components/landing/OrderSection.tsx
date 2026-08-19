"use client";
import { useState } from "react";
import { ShoppingBag, Package, Truck, CheckCircle2, Star, Phone, User, MapPin, Mail } from "lucide-react";
import { apiFetch } from "@/lib/api-client";
import type { Product } from "@/types/domain";

export default function OrderSection({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const total = product.price * qty;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await apiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          customerEmail: form.email || "",
          customerPhone: form.phone,
          customerAddress: form.address,
          quantity: qty,
          totalPrice: total,
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="order" className="py-20 sm:py-28" style={{ background: "linear-gradient(135deg,#fff1f3,#fdf2f8,#fff8f0)" }}>
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-3">Order Placed! 🎉</h2>
          <p className="text-gray-500 mb-2">
            Thank you, <strong>{form.name}</strong>! Your order has been received.
          </p>
          <p className="text-gray-500 mb-8">
            Our team will contact you at <strong>{form.phone}</strong> within 24 hours to confirm.
          </p>
          <button
            onClick={() => { setSuccess(false); setForm({ name: "", phone: "", email: "", address: "" }); setQty(1); }}
            className="btn-primary">
            Order Again ✨
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="order"
      className="py-20 sm:py-28"
      style={{ background: "linear-gradient(135deg,#fff1f3 0%,#fdf2f8 50%,#fff8f0 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="section-tag">Limited Time Offer</span>
          <h2 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Order Your{" "}
            <span className="text-gradient">Glow Serum</span>
          </h2>
          <p className="text-gray-500">Free delivery across Pakistan. Cash on Delivery available.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Order summary card */}
          <div className="space-y-6">
            <div className="card-glass p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-rose-100">
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900">{product.name}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 star-filled" fill="currentColor" />)}
                    <span className="text-xs text-gray-500 ml-1">{product.rating} ({product.reviews.toLocaleString()})</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gradient">PKR {product.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-400 line-through">PKR {product.originalPrice.toLocaleString()}</p>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-semibold text-gray-700">Quantity</span>
                <div className="flex items-center gap-3 bg-white rounded-2xl border border-rose-100 p-1">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-9 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold transition flex items-center justify-center text-xl leading-none">
                    −
                  </button>
                  <span className="w-8 text-center font-bold text-gray-900">{qty}</span>
                  <button
                    onClick={() => setQty(Math.min(product.stock, qty + 1))}
                    className="w-9 h-9 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold transition flex items-center justify-center text-xl leading-none">
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="rounded-2xl p-4 mb-6"
                style={{ background: "linear-gradient(135deg,rgba(244,63,106,0.06),rgba(251,191,36,0.06))" }}>
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <span>Subtotal ({qty} bottle{qty > 1 ? "s" : ""})</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-green-600 mb-2">
                  <span>🚚 Delivery</span>
                  <span className="font-semibold">FREE</span>
                </div>
                <div className="border-t border-rose-100 pt-2 mt-2 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gradient">PKR {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Delivery features */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Package, label: "Secure\nPackaging" },
                  { icon: Truck, label: "Free\nDelivery" },
                  { icon: ShoppingBag, label: "Cash on\nDelivery" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="text-center p-3 rounded-2xl bg-white/70 border border-rose-50">
                    <Icon className="w-5 h-5 text-rose-400 mx-auto mb-1" />
                    <p className="text-[10px] font-semibold text-gray-600 leading-tight whitespace-pre-line">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Savings badge */}
            <div className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-green-50 border border-green-100">
              <span className="text-green-600 text-lg">🎁</span>
              <span className="text-green-700 text-sm font-semibold">
                You save PKR {((product.originalPrice - product.price) * qty).toLocaleString()} on this order!
              </span>
            </div>
          </div>

          {/* Order form */}
          <div className="card-glass p-6 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-gray-900 mb-6">Delivery Details</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-rose-400" /> Full Name <span className="text-rose-500">*</span></span>
                </label>
                <input className="input-field" placeholder="e.g. Ayesha Khan" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-rose-400" /> Phone Number <span className="text-rose-500">*</span></span>
                </label>
                <input className="input-field" placeholder="+92 300 0000000" type="tel" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-rose-400" /> Email (Optional)</span>
                </label>
                <input className="input-field" placeholder="ayesha@example.com" type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-rose-400" /> Delivery Address <span className="text-rose-500">*</span></span>
                </label>
                <textarea className="input-field h-24 resize-none" placeholder="House no., Street, City, Province"
                  value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">{error}</div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full mt-2 disabled:opacity-70">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Placing Order...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    Place Order — PKR {total.toLocaleString()}
                  </span>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                🔒 Your information is 100% secure. Cash on Delivery across Pakistan.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
