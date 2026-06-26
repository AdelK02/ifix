"use client";

import React from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";

interface Brand {
  name: string;
  category: string;
}

const brands: Brand[] = [
  { name: "SONY", category: "BRAVIA Displays" },
  { name: "SAMSUNG", category: "QLED & Washers" },
  { name: "LG", category: "OLED & Laundry" },
  { name: "BOSCH", category: "German Engineering" },
  { name: "WHIRLPOOL", category: "Home Appliances" },
  { name: "HAIER", category: "Smart Cooling" },
  { name: "PANASONIC", category: "Japanese Quality" },
  { name: "IFB", category: "Laundry Care" }
];

export default function TrustedBrands() {
  return (
    <section id="trusted-brands" className="py-12 bg-white dark:bg-slate-950 border-y border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
              Brand Support
            </h4>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              Authorized Reseller & Service Solutions
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 px-3.5 py-1.5 rounded-full w-fit">
            <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            Genuine spare parts sourced directly from manufacturers
          </div>
        </div>

        {/* 8-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200/40 dark:border-slate-800/40 transition-all hover:border-slate-350 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <span className="text-sm font-black tracking-widest text-slate-800 dark:text-white">
                {brand.name}
              </span>
              <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mt-1 text-center">
                {brand.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
