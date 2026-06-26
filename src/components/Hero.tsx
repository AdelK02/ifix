"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

export default function Hero() {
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

  const scrollToCategories = () => {
    const el = document.getElementById("categories");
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
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center bg-background pt-24 sm:pt-28 overflow-hidden transition-colors duration-200"
    >
      {/* Visual background details */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text details */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-1.5 text-primary"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[10px] font-extrabold tracking-widest uppercase">
                Premium Electronics Reseller & Service
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Better living. <br />
                <span className="text-slate-400 dark:text-slate-500 font-normal">Expertly supported.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover next-generation Smart TVs and high-efficiency Washing Machines from global leading brands, backed by IFIX certified local support in Kozhikode.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs tracking-wide shadow-sm hover:shadow flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                Book Diagnostic <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={scrollToCategories}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs tracking-wide transition-all cursor-pointer"
              >
                Explore Brands
              </button>
            </motion.div>
          </div>

          {/* Right Image element */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-slate-200/60 dark:border-slate-800/60"
            >
              <Image
                src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1000&q=80"
                alt="IFIX Smart Home TV Lounge"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
