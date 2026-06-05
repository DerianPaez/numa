"use client";

import { useState } from "react";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { StarProduct } from "@/components/sections/StarProduct";
import { ProductCollection } from "@/components/sections/ProductCollection";
import { Benefits } from "@/components/sections/Benefits";
import { Essence } from "@/components/sections/Essence";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { ProductModal } from "@/components/sections/ProductModal";
import { Product } from "@/data/products";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-[#c5a85c] selection:text-[#020c08] bg-[#020c08]">
      <div className="absolute top-10 left-[10%] glow-spot" />
      <div className="absolute top-[25%] right-[5%] glow-spot-gold" />
      <div className="absolute top-[60%] left-[-10%] glow-spot" />
      <div className="absolute bottom-[10%] right-[10%] glow-spot-gold" />

      <Header />

      <main className="grow z-10">
        <Hero />
        <StarProduct />
        <ProductCollection onSelectProduct={setSelectedProduct} />
        <Benefits />
        <Essence />
        <Testimonials />
        <FinalCTA />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
