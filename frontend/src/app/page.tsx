"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import IngredientsSection from "@/components/landing/IngredientsSection";
import ReviewsSection from "@/components/landing/ReviewsSection";
import OrderSection from "@/components/landing/OrderSection";
import Footer from "@/components/landing/Footer";
import type { Product } from "@/types/domain";
export default function LandingPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState(false);

  const loadProduct = () => {
    setError(false);
    fetch("https://wellnessbeauty-production-290b.up.railway.app/api/products", {
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load product");
        return response.json();
      })
      .then(setProduct)
      .catch(() => setError(true));
  };

  useEffect(() => {
    loadProduct();
  }, []);
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-hero-gradient px-4">
        <div className="text-center">
          <p className="text-rose-600 font-semibold mb-4">We could not load the product right now.</p>
          <button onClick={loadProduct} className="btn-primary">Try again</button>
        </div>
      </div>
    );
  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-hero-gradient">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full border-4 border-rose-200 border-t-rose-500 animate-spin" />
          <p className="text-rose-400 font-medium tracking-wide">Loading Wellness...</p>
        </div>
      </div>
    );
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection product={product} />
      <BenefitsSection benefits={product.benefits} />
      <IngredientsSection ingredients={product.ingredients} howToUse={product.howToUse} />
      <ReviewsSection rating={product.rating} reviewCount={product.reviews} />
      <OrderSection product={product} />
      <Footer />
    </main>
  );
}
