"use client";

import React, { useState } from "react";
import { Tv, RotateCw, CheckCircle, Clock, IndianRupee, HelpCircle } from "lucide-react";
import Image from "next/image";

interface ServicePackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
}

interface ServiceSection {
  id: "tv" | "wm";
  label: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  image: string;
  packages: ServicePackage[];
}

const servicesCatalog: ServiceSection[] = [
  {
    id: "tv",
    label: "Television Services",
    icon: <Tv className="w-4 h-4" />,
    title: "Authorized TV Support & Calibration",
    subtitle: "Professional service for OLED, QLED, and LED panels.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    packages: [
      {
        id: "tv-mount",
        name: "Standard Wall Mount & Setup",
        price: "₹999",
        duration: "1 Hour",
        description: "Heavy-duty level mounting with bracket inspection, input connection setup, and power line checks.",
        features: ["Premium wall bracket check", "Secure masonry mounting", "HDMI port setup", "Smart TV WiFi configuration"]
      },
      {
        id: "tv-calib",
        name: "OLED & QLED Calibration",
        price: "₹1,999",
        duration: "1.5 Hours",
        description: "Professional tone-mapping calibration for accurate HDR levels, black depth, and color gamuts.",
        features: ["DCI-P3 color tuning", "HDR profile configs", "Aspect ratio adjustments", "Ambient light tuning"]
      },
      {
        id: "tv-backlight",
        name: "Backlight Panel Repair",
        price: "₹2,999+",
        duration: "3 Hours",
        description: "Diagnose and replace damaged LED array segments if display stays dark while audio plays.",
        features: ["Complete LED strip swap", "Reflector sheet alignment", "Current output tuning", "90-day warranty card"]
      }
    ]
  },
  {
    id: "wm",
    label: "Washing Machine Services",
    icon: <RotateCw className="w-4 h-4" />,
    title: "Washing Machine Repairs & Maintenance",
    subtitle: "Complete solutions for front-load and top-load washing units.",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80",
    packages: [
      {
        id: "wm-clean",
        name: "Deep Clean & Descaling Service",
        price: "₹1,499",
        duration: "1.5 Hours",
        description: "Complete mineral descale of heating coils, door gasket sanitizing, and tub filter clear out.",
        features: ["Mineral coil descaling", "Mold gasket sanitizing", "Drain pump filter clear", "Tub diagnostics test"]
      },
      {
        id: "wm-bearing",
        name: "Drum Suspension & Bearing Swap",
        price: "₹2,499+",
        duration: "4 Hours",
        description: "Solve loud grinding noises and excessive spin vibration with new bearings and dampeners.",
        features: ["Double-sealed bearings", "Heavy-duty tub seals", "Shock absorber replacement", "Drum balancing run"]
      },
      {
        id: "wm-pcb",
        name: "PCB / Board Micro-Repair",
        price: "₹3,499+",
        duration: "1-2 Days",
        description: "Micro-soldering diagnostics for inverter control boards experiencing power failures or cycles.",
        features: ["Control module test", "Wiring harness check", "Firmware updates", "Surge board check"]
      }
    ]
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<"tv" | "wm">("tv");

  const currentSection = servicesCatalog.find((sec) => sec.id === activeTab)!;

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
    <section id="services" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
            Service Catalog
          </h4>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Transparent Pricing. Authorized Quality.
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Select an appliance category to review our fixed rates and standard package features.
          </p>
        </div>

        {/* Minimalist Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-full border border-slate-200/50 dark:border-slate-800/50">
            {servicesCatalog.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-300"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Product / Service Photo */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800/60 shadow-sm bg-slate-100 dark:bg-slate-900">
              <Image
                src={currentSection.image}
                alt={currentSection.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/40 dark:border-slate-800/40 flex gap-3.5 items-start">
              <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="text-xs font-extrabold text-slate-900 dark:text-white">Custom Diagnostics</h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  If your appliance fault is not listed, our basic inspection fee is just ₹299. We waive this diagnostic fee completely if you choose to proceed with our repair.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Service Package List */}
          <div className="lg:col-span-7 space-y-4">
            {currentSection.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="premium-card p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {pkg.name}
                      </h4>
                      <div className="flex items-center gap-4 mt-1 text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <IndianRupee className="w-3.5 h-3.5" /> Pricing: {pkg.price}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={scrollToContact}
                      className="px-4.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-[10px] font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                    >
                      Book Service
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Checklist features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        <span className="text-[10px] font-medium text-slate-600 dark:text-slate-355">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
