"use client";

import React, { useState } from "react";
import { Cpu, Send, ShieldCheck, Mail } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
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

  const quickLinks = [
    { id: "home", label: "Home Base" },
    { id: "categories", label: "Categories" },
    { id: "featured-products", label: "Products Catalog" },
    { id: "services", label: "Service Rates" },
    { id: "why-choose-us", label: "Why Choose Us" },
    { id: "store-locations", label: "Store Locations" }
  ];

  const calicutAreas = [
    "Calicut Bypass",
    "Mavoor Road",
    "Elathur Coast",
    "Pantheeramkavu",
    "Koduvally Hub",
    "Kunnamangalam",
    "Balussery Town",
    "Ramanattukara"
  ];

  return (
    <footer className="bg-white dark:bg-slate-950 text-slate-500 pt-16 pb-8 border-t border-slate-200 dark:border-slate-900 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-900">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer w-fit" onClick={() => scrollTo("home")}>
              <Cpu className="w-5 h-5 text-primary" />
              <span className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                IFIX
              </span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed max-w-sm">
              Authorized reseller and certified service solutions for premium Smart TVs and modern washing machines. Delivering reliable household care across Kozhikode since 2018.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 dark:text-slate-500">
              <ShieldCheck className="w-4 h-4 text-primary" /> Original Manufacturer Warranty
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-wider">
              Directory
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-xs font-medium text-slate-405 dark:text-slate-400 hover:text-primary transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Coverage */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-wider">
              Kozhikode Service Area
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-slate-400 dark:text-slate-500">
              {calicutAreas.map((area, idx) => (
                <span key={idx} className="font-medium">
                  • {area}
                </span>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-slate-900 dark:text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-primary" /> Care Newsletter
            </h4>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
              Subscribe for service maintenance advice and limited discounts.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-4 pr-10 text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 p-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white transition-colors cursor-pointer text-slate-700 dark:text-slate-300"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <span className="text-[10px] font-bold text-emerald-500 block">
                Thank you! Subscription confirmed.
              </span>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-slate-400 dark:text-slate-650 font-bold uppercase tracking-wider">
            &copy; {new Date().getFullYear()} IFIX APPLIANCES LTD. All rights reserved.
          </p>
          <div className="flex gap-4 text-[10px] text-slate-400 dark:text-slate-650 font-bold uppercase tracking-wider">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span className="text-slate-300 dark:text-slate-800">|</span>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
