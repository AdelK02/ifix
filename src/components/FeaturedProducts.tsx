"use client";

import React from "react";
import Image from "next/image";
import { Tv, RotateCw, Sparkles, ShoppingBag, ShieldCheck } from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: string;
  type: "tv" | "wm";
  price: string;
  image: string;
  description: string;
  specs: string[];
  serviceIncluded: string;
}

const products: Product[] = [
  {
    id: "sony-a95l",
    name: "BRAVIA XR A95L OLED 4K TV",
    brand: "SONY",
    type: "tv",
    price: "₹2,09,999",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80",
    description: "Flagship QD-OLED display with Cognitive Processor XR for contrast and color control.",
    specs: ["65\" QD-OLED Panel", "Acoustic Surface Audio+", "Cognitive Processor XR", "HDR10 & Dolby Vision"],
    serviceIncluded: "Free Wall Mounting & 1-Year Calibration Care"
  },
  {
    id: "bosch-s6",
    name: "Series 6 Inverter Front Load",
    brand: "BOSCH",
    type: "wm",
    price: "₹54,999",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
    description: "EcoSilence Drive inverter wash machine with AntiStain technology and SpeedPerfect option.",
    specs: ["9kg Drum Capacity", "1400 RPM Spin Velocity", "EcoSilence Drive Motor", "AntiVibration Design"],
    serviceIncluded: "Free Installation & 1-Year AMC Descaling"
  },
  {
    id: "lg-c4",
    name: "OLED evo C4 Smart TV",
    brand: "LG",
    type: "tv",
    price: "₹1,29,999",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80",
    description: "High-performance gaming and movie screen featuring the Alpha 9 AI processor.",
    specs: ["55\" OLED evo Panel", "144Hz Variable Refresh Rate", "webOS 24 Interface", "Dolby Atmos Spatial Sound"],
    serviceIncluded: "Free Custom Flush Mount Setup"
  },
  {
    id: "samsung-bespoke",
    name: "Bespoke AI Inverter Washer",
    brand: "SAMSUNG",
    type: "wm",
    price: "₹59,999",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    description: "Intelligent AI-driven laundry care with customized detergent dispensation.",
    specs: ["11kg Large Capacity", "AI Ecobubble Technology", "Auto Dispense System", "SmartThings App Sync"],
    serviceIncluded: "Free Inverter Board Lifetime Care"
  }
];

export default function FeaturedProducts() {
  const scrollToContact = () => {
    const el = document.getElementById("contact-cta");
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="featured-products" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Premium Catalog
            </h4>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Featured Flagships
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              We resell brand-new premium models and provide authorized lifetime support. Explore our top recommended setups.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
            <ShieldCheck className="w-4 h-4 text-primary" /> Full Brand Warranty Included
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="premium-card flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Product Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-850">
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 hover:scale-103"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-white/95 dark:bg-slate-900/95 border border-slate-200/50 dark:border-slate-800/50 text-[9px] font-bold text-slate-700 dark:text-slate-300 tracking-wider">
                    {prod.brand}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
                        {prod.type === "tv" ? "Television" : "Washing Machine"}
                      </span>
                      <span className="text-sm font-extrabold text-primary">{prod.price}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight line-clamp-1">
                      {prod.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Specifications */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-850">
                    {prod.specs.map((spec, index) => (
                      <div key={index} className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-405 font-medium">
                        <span className="w-1 h-1 rounded-full bg-slate-350 dark:bg-slate-700 flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service inclusions & Buttons */}
              <div className="p-5 pt-0 mt-auto space-y-3">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 leading-tight">
                    {prod.serviceIncluded}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={scrollToContact}
                    className="py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-[10px] font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    Inquire Buy
                  </button>
                  <button
                    onClick={scrollToContact}
                    className="py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-[10px] font-bold text-white transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                  >
                    Book Service
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
