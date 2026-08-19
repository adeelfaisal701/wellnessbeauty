"use client";
import { useState, useEffect } from "react";
import { Sparkles, Menu, X } from "lucide-react";
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const links = [
    { label: "Benefits", href: "#benefits" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Reviews", href: "#reviews" },
    { label: "Order Now", href: "#order" },
  ];
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-white/40 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-serif font-bold text-lg text-gray-900">
              Wellness<span className="text-gradient"> Beauty</span>
            </span>
          </a>
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.slice(0, 3).map((l) => (
              <a key={l.href} href={l.href}
                className="text-sm font-medium text-gray-600 hover:text-rose-500 transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-4">
            <a href="#order" className="btn-primary text-sm px-6 py-2.5">
              Order Now — PKR 3,499
            </a>
          </div>
          {/* Mobile toggle */}
          <button className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-rose-50 transition"
            onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/40 px-4 pt-4 pb-6 space-y-2">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-4 rounded-xl text-sm font-medium text-gray-700 hover:bg-rose-50 hover:text-rose-500 transition">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
