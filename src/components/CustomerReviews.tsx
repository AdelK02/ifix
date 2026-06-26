"use client";

import React from "react";
import { Star, Tv, RotateCw, Quote } from "lucide-react";

interface Review {
  id: number;
  name: string;
  location: string;
  appliance: string;
  type: "tv" | "wm";
  rating: number;
  text: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "David Kumar",
    location: "Mavoor Road, Kozhikode",
    appliance: "Sony BRAVIA 65\" OLED TV",
    type: "tv",
    rating: 5,
    text: "My Sony OLED display suddenly went black. The IFIX technician diagnosed the motherboard power segments and replaced the faulty ICs on-site the same afternoon. Brilliant work.",
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Sarah Mathew",
    location: "Bypass Junction, Kozhikode",
    appliance: "Bosch Serie 6 Front Loader",
    type: "wm",
    rating: 5,
    text: "Our washing machine was shaking heavily during high-spin cycles. The technician replaced the drum bearings and dampeners. It runs silently now. Very professional service.",
    date: "1 week ago"
  },
  {
    id: 3,
    name: "James Luke",
    location: "Elathur, Kozhikode",
    appliance: "LG OLED evo C4 Smart TV",
    type: "tv",
    rating: 5,
    text: "Outstanding TV flush mounting service. Clean masonry drills, level checks, and neat cable concealment. Calibrated the color profile as well. Highly recommend this team.",
    date: "3 weeks ago"
  }
];

export default function CustomerReviews() {
  return (
    <section id="customer-reviews" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
            Customer Feedback
          </h4>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Trusted by Kozhikode Homeowners
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Read verified reviews from residents who got their entertainment setups and laundry appliances serviced.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="premium-card p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating stars & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-450 text-amber-450 flex-shrink-0" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold">{rev.date}</span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-655 dark:text-slate-355 leading-relaxed italic">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-850 space-y-3">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{rev.name}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{rev.location}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-[9px] font-bold text-slate-500 dark:text-slate-400">
                  {rev.type === "tv" ? (
                    <Tv className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <RotateCw className="w-3.5 h-3.5 text-secondary" />
                  )}
                  {rev.appliance}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
