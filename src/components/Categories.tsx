"use client";

import React from "react";
import { Tv, RotateCw, Monitor, Smartphone, Layers, CheckCircle } from "lucide-react";

interface Category {
  id: string;
  name: string;
  count: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

const categories: Category[] = [
  {
    id: "televisions",
    name: "Smart Televisions",
    count: "OLED • QLED • 4K UHD",
    description: "Experience cinema-grade entertainment. Authorised retail sales, custom wall mounting setups, and certified panel diagnostics.",
    icon: <Tv className="w-5 h-5 text-primary" />,
    features: [
      "Panel replacement & micro-wiring",
      "Display color profile calibration",
      "Motherboard component micro-soldering",
      "Concealed cable wall mounting setup"
    ]
  },
  {
    id: "washers",
    name: "Washing Machines",
    count: "Front Load • Top Load • Dryers",
    description: "Keep your clothes immaculate. Smart inverter motor repairs, drum bearing alignments, and chemical descaling services.",
    icon: <RotateCw className="w-5 h-5 text-secondary" />,
    features: [
      "Inverter drive motor diagnostics",
      "Suspension shock absorber alignment",
      "Motherboard PCB repair & chip update",
      "Deep chemical descaling service"
    ]
  }
];

export default function Categories() {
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
    <section id="categories" className="py-20 sm:py-28 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
            Core Departments
          </h4>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Curated Categories. Dedicated Services.
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            By focusing exclusively on two core appliances, our specialized engineers deliver higher quality repairs and unmatched product expertise.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="premium-card p-6 sm:p-10 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Icon & Count */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50">
                    {cat.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                    {cat.count}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-2.5 pt-2">
                  {cat.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-650 dark:text-slate-350">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={scrollToContact}
                  className="w-full py-3 rounded-xl bg-slate-850 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-white transition-all cursor-pointer"
                >
                  Book Department Service
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
