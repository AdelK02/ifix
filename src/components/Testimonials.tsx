"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, Tv, RotateCw } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  appliance: string;
  type: "tv" | "wm";
  rating: number;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "David K.",
    location: "Oakwood Heights",
    appliance: "Sony BRAVIA 65\" OLED TV",
    type: "tv",
    rating: 5,
    text: "My Sony OLED suddenly went black while the sound was still playing. The IFIX technician arrived the same afternoon, diagnosed a faulty backlight driver board, and replaced the LED component on-site. It's been working perfectly since!",
    avatar: "DK"
  },
  {
    id: 2,
    name: "Sarah M.",
    location: "Riverwood Hills",
    appliance: "Bosch 8kg Front Load Washer",
    type: "wm",
    rating: 5,
    text: "Our washing machine was shaking violently and making a horrible grinding sound. The technician replaced the drum bearings and suspension shock absorbers. It is now incredibly quiet, just like the day we bought it. Highly recommended!",
    avatar: "SM"
  },
  {
    id: 3,
    name: "James L.",
    location: "Downtown Crossings",
    appliance: "Samsung 75\" QLED TV",
    type: "tv",
    rating: 5,
    text: "Outstanding TV wall mounting service! They used premium dry-wall brackets, concealed all the messy cables inside the wall cavity, and calibrated the HDR profiles. The screen looks spectacular. Very tidy and professional.",
    avatar: "JL"
  },
  {
    id: 4,
    name: "Priya R.",
    location: "Greenwood Valley",
    appliance: "IFB Senator Top Load Washer",
    type: "wm",
    rating: 5,
    text: "The deep clean and descaling service was worth every cent. The drum had accumulated bad mold odors over the years, causing laundry to smell. The technician cleaned it out thoroughly. Wonderful results!",
    avatar: "PR"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-950/40 transition-colors duration-300 relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-primary mb-3">
            Real Customer Reviews
          </h2>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Trusted By 15,000+ Homeowners
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Hear from families and businesses who trust IFIX to keep their Televisions and Washing Machines in perfect condition.
          </p>
        </div>

        {/* Testimonial Slider Card */}
        <div className="glass rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 dark:border-slate-800 relative">
          
          {/* Quote Icon Background */}
          <div className="absolute top-8 right-8 text-slate-200/50 dark:text-slate-800/50 pointer-events-none">
            <Quote className="w-20 h-20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Avatar / Device Info */}
            <div className="md:col-span-4 flex flex-col items-center text-center md:text-left md:items-start space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-black text-2xl shadow-md">
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  {testimonials[activeIndex].location}
                </p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-200/50 dark:bg-slate-850 border border-slate-200/20 text-slate-700 dark:text-slate-300 text-xs font-bold">
                {testimonials[activeIndex].type === "tv" ? (
                  <Tv className="w-4 h-4 text-primary" />
                ) : (
                  <RotateCw className="w-4 h-4 text-secondary" />
                )}
                {testimonials[activeIndex].appliance}
              </div>
            </div>

            {/* Testimonial Text */}
            <div className="md:col-span-8 space-y-6">
              <div className="flex gap-1 justify-center md:justify-start">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <blockquote className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed italic">
                &ldquo;{testimonials[activeIndex].text}&rdquo;
              </blockquote>

              {/* Slider Dots & Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
                <div className="flex gap-1.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeIndex === idx ? "w-6 bg-primary" : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
