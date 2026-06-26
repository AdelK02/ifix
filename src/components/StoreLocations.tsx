"use client";

import React from "react";
import { MapPin, Phone, Clock, ExternalLink, ShieldCheck } from "lucide-react";

interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapLink: string;
}

const locations: Location[] = [
  {
    id: "bypass-hub",
    name: "Kozhikode Bypass Hub",
    address: "Hilite Business Park, Calicut Bypass, Kozhikode, Kerala 673016",
    phone: "+91 98460 55501",
    hours: "9:00 AM - 8:00 PM (Daily)",
    mapLink: "https://maps.google.com"
  },
  {
    id: "mavoor-road",
    name: "Mavoor Road Depot",
    address: "Focus Mall, Mavoor Road, Calicut, Kozhikode, Kerala 673004",
    phone: "+91 98460 55502",
    hours: "9:00 AM - 8:00 PM (Daily)",
    mapLink: "https://maps.google.com"
  },
  {
    id: "elathur-center",
    name: "Elathur Support Center",
    address: "Coast Road, Elathur, Calicut, Kozhikode, Kerala 673303",
    phone: "+91 98460 55503",
    hours: "9:00 AM - 6:00 PM (Sunday Closed)",
    mapLink: "https://maps.google.com"
  }
];

export default function StoreLocations() {
  return (
    <section id="store-locations" className="py-20 sm:py-28 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Our Centers
            </h4>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Physical Store Locations
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              Walk into any of our premium reseller and service depots in Kozhikode for immediate product support.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 px-4 py-2 rounded-full shadow-sm">
            <ShieldCheck className="w-4 h-4 text-primary" /> Calicut Area Service Cover
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="premium-card p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {loc.name}
                  </h3>
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[36px]">
                  {loc.address}
                </p>

                {/* Details list */}
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-3 text-xs">
                    <Phone className="w-4 h-4 text-slate-450 dark:text-slate-500 flex-shrink-0" />
                    <a
                      href={`tel:${loc.phone.replace(/\s/g, "")}`}
                      className="font-semibold text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                    >
                      {loc.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-4 h-4 text-slate-450 dark:text-slate-500 flex-shrink-0" />
                    <span>{loc.hours}</span>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-850">
                <a
                  href={loc.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-extrabold text-primary hover:underline uppercase tracking-wider cursor-pointer"
                >
                  Get Directions <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
