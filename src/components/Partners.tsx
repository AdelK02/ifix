"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

interface Brand {
  name: string;
  sub: string;
  style: string;
}

const brands: Brand[] = [
  { name: "SAMSUNG", sub: "QLED & Washers", style: "border-blue-500/20 text-blue-600 dark:text-blue-400" },
  { name: "LG", sub: "OLED & DirectDrive", style: "border-rose-500/20 text-rose-600 dark:text-rose-400" },
  { name: "SONY", sub: "BRAVIA Displays", style: "border-slate-500/20 text-slate-800 dark:text-white" },
  { name: "BOSCH", sub: "Inverter Washers", style: "border-cyan-500/20 text-cyan-600 dark:text-cyan-400" },
  { name: "WHIRLPOOL", sub: "6th Sense Tech", style: "border-yellow-500/20 text-yellow-600 dark:text-yellow-400" },
  { name: "HAIER", sub: "Smart Appliances", style: "border-sky-500/20 text-sky-600 dark:text-sky-400" },
  { name: "PANASONIC", sub: "4K & EcoNavi", style: "border-indigo-500/20 text-indigo-600 dark:text-indigo-400" },
  { name: "IFB", sub: "Front Load Pros", style: "border-emerald-500/20 text-emerald-600 dark:text-emerald-400" }
];

export default function Partners() {
  // Triple the brands array to ensure continuous seamless scroll without empty gaps
  const doubledBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-secondary" />
          <span className="text-sm font-extrabold text-slate-300 uppercase tracking-widest">
            Authorized Spare Parts & Service Capability
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          *All brand names, trademarks and logos are properties of their respective owners.
        </span>
      </div>

      {/* Infinite Marquee */}
      <div className="marquee-container relative w-full py-4">
        <div className="marquee-content animate-marquee hover:[animation-play-state:paused] flex gap-8">
          {doubledBrands.map((brand, idx) => (
            <div
              key={idx}
              className={`flex-shrink-0 flex flex-col justify-center items-center w-48 py-4 px-6 rounded-2xl bg-slate-800/40 border backdrop-blur-sm transition-all hover:bg-slate-800/70 hover:scale-105 ${brand.style}`}
            >
              <span className="text-lg font-black tracking-widest">{brand.name}</span>
              <span className="text-[10px] font-bold text-slate-500 tracking-wider mt-1 uppercase">
                {brand.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
