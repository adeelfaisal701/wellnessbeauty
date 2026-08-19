"use client";
import { Star, Shield, Leaf, Award, ChevronDown } from "lucide-react";
import type { Product } from "@/types/domain";

const ProductVisual = () => (
  <div className="relative flex items-center justify-center">
    {/* Glow rings */}
    <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full opacity-20 animate-pulse-slow"
      style={{ background: "radial-gradient(circle, #f43f6a 0%, transparent 70%)" }} />
    <div className="absolute w-52 h-52 sm:w-72 sm:h-72 rounded-full opacity-15 animate-pulse-slow"
      style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)", animationDelay: "1s" }} />

    {/* Bottle mockup */}
    <div className="relative z-10 animate-float">
      <div className="relative w-44 h-64 sm:w-56 sm:h-80">
        {/* Bottle body */}
        <div className="absolute inset-0 rounded-[40px] shadow-beauty-lg"
          style={{
            background: "linear-gradient(145deg, rgba(255,241,243,0.95) 0%, rgba(253,242,248,0.9) 40%, rgba(255,248,240,0.95) 100%)",
            border: "1.5px solid rgba(244,63,106,0.2)",
          }}>
          {/* Liquid fill effect */}
          <div className="absolute bottom-0 left-0 right-0 h-3/5 rounded-b-[40px] opacity-30"
            style={{ background: "linear-gradient(180deg, transparent, rgba(244,63,106,0.3))" }} />

          {/* Label */}
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
            <div className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#f43f6a,#fbbf24)" }}>
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <p className="font-serif font-bold text-gray-800 text-sm leading-tight">Wellness</p>
            <p className="font-serif font-bold text-gray-800 text-sm">Glow Serum</p>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto my-1.5" />
            <p className="text-[10px] text-gray-500 font-medium tracking-wide">VITAMIN C • 30ML</p>
          </div>

          {/* Shine */}
          <div className="absolute top-6 left-4 w-3 h-16 rounded-full opacity-40 rotate-12"
            style={{ background: "linear-gradient(180deg, white, transparent)" }} />
        </div>

        {/* Cap */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-10 rounded-t-2xl rounded-b-xl shadow-md"
          style={{ background: "linear-gradient(145deg, #f43f6a, #be123c)" }} />

        {/* Dropper */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-2 h-10 rounded-full"
          style={{ background: "linear-gradient(180deg, #9f1239, #f43f6a)" }} />
      </div>
    </div>

    {/* Floating badges */}
    <div className="absolute -right-4 sm:-right-8 top-12 glass rounded-2xl px-3 py-2 shadow-card border border-white/60 animate-fade-up"
      style={{ animationDelay: "0.4s" }}>
      <div className="flex items-center gap-1.5">
        <div className="flex">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 star-filled" fill="currentColor" />)}
        </div>
        <span className="text-xs font-bold text-gray-800">4.9</span>
      </div>
      <p className="text-[10px] text-gray-500 mt-0.5">2,847 reviews</p>
    </div>

    <div className="absolute -left-4 sm:-left-8 bottom-16 glass rounded-2xl px-3 py-2 shadow-card border border-white/60 animate-fade-up"
      style={{ animationDelay: "0.6s" }}>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#f43f6a,#ec4899)" }}>
          <Shield className="w-3 h-3 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-gray-800">Dermatologist</p>
          <p className="text-[10px] text-gray-500">Tested & Approved</p>
        </div>
      </div>
    </div>

    <div className="absolute -right-2 sm:-right-6 bottom-8 glass rounded-2xl px-3 py-2 shadow-card border border-white/60 animate-fade-up"
      style={{ animationDelay: "0.8s" }}>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#fbbf24,#f59e0b)" }}>
          <Award className="w-3 h-3 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-gray-800">Best Seller</p>
          <p className="text-[10px] text-gray-500">2024 Award</p>
        </div>
      </div>
    </div>
  </div>
);

export default function HeroSection({ product }: { product: Product }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <section
      className="min-h-screen flex flex-col justify-center pt-16 sm:pt-20 pb-8"
      style={{ background: "linear-gradient(135deg,#fff1f3 0%,#fdf2f8 40%,#fce7f3 70%,#fff8f0 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">

          {/* Left content */}
          <div className="order-2 lg:order-1 space-y-6 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="section-tag">
                ✨ &nbsp;Pakistan&apos;s #1 Glow Serum
              </span>
              <span className="inline-block bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                -{discount}% OFF
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
              {product.name.split(" ").slice(0, 1)}{" "}
              <span className="text-gradient">
                {product.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            <p className="font-serif text-xl sm:text-2xl text-gray-600 italic">
              &ldquo;{product.tagline}&rdquo;
            </p>

            <p className="text-gray-600 text-base leading-relaxed max-w-lg">
              {product.description}
            </p>

            {/* Stars */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 star-filled" fill="currentColor" />
                ))}
              </div>
              <span className="font-bold text-gray-900">{product.rating}</span>
              <span className="text-gray-500 text-sm">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <div>
                <span className="text-3xl sm:text-4xl font-bold text-gradient">
                  PKR {product.price.toLocaleString()}
                </span>
                <span className="ml-3 text-lg text-gray-400 line-through">
                  PKR {product.originalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Trust badges row */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "🌿", label: "97% Natural" },
                { icon: "🧪", label: "Paraben-Free" },
                { icon: "🐰", label: "Cruelty-Free" },
                { icon: "🏥", label: "Dermatologist Tested" },
              ].map((b) => (
                <div key={b.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 border border-rose-100 text-xs font-medium text-gray-700">
                  <span>{b.icon}</span> {b.label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#order" className="btn-primary text-base">
                Order Now — PKR {product.price.toLocaleString()}
              </a>
              <a href="#benefits" className="btn-outline text-base">
                See Benefits
              </a>
            </div>

            {/* Stock warning */}
            {product.stock < 20 && (
              <p className="text-sm text-rose-600 font-medium flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                Only {product.stock} bottles left in stock!
              </p>
            )}
          </div>

          {/* Right - product visual */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in">
            <ProductVisual />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="flex justify-center mt-4 animate-bounce">
        <ChevronDown className="w-6 h-6 text-rose-300" />
      </div>
    </section>
  );
}
