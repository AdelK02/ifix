"use client";

import React from "react";
import { Users, Truck, ShieldCheck, Settings } from "lucide-react";

interface ValueProp {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const valueProps: ValueProp[] = [
  {
    id: 1,
    title: "Brand-Certified Engineers",
    description: "Our technicians undergo direct manufacturer training programs to service complex display panels and direct-drive inverter systems.",
    icon: <Users className="w-5 h-5 text-primary" />
  },
  {
    id: 2,
    title: "2-Hour Diagnostic Dispatch",
    description: "Book an inspection slot and receive on-site engineer visitation at your home in Kozhikode in under 2 hours.",
    icon: <Truck className="w-5 h-5 text-primary" />
  },
  {
    id: 3,
    title: "Original Manufacturer Spares",
    description: "We use only genuine parts sourced directly from Sony, Samsung, LG, Bosch, and Whirlpool warehouses, carrying formal serial labels.",
    icon: <Settings className="w-5 h-5 text-primary" />
  },
  {
    id: 4,
    title: "90-Day Full Protection Warranty",
    description: "Every repair service is backed by a 90-day replacement warranty on parts and a 30-day labor guarantee.",
    icon: <ShieldCheck className="w-5 h-5 text-primary" />
  }
];

export default function WhyChooseUs() {
  const stats = [
    { label: "Appliances Serviced", value: "18,000+" },
    { label: "Certified Engineers", value: "32" },
    { label: "Kozhikode Locations", value: "3 Stores" },
    { label: "Customer Rating", value: "4.8/5" }
  ];

  return (
    <section id="why-choose-us" className="py-20 sm:py-28 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Why IFIX
            </h4>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Standard of Service
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              When it comes to your critical home entertainment and laundry appliances, reliability is key. IFIX blends authorized dealership sales with rapid, certified engineering, ensuring Kozhikode households receive premier support.
            </p>
          </div>
        </div>

        {/* Value Prop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {valueProps.map((item) => (
            <div
              key={item.id}
              className="premium-card p-6 sm:p-8 flex items-start gap-5"
            >
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 flex-shrink-0">
                {item.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-405 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-10 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 shadow-sm">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </span>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
