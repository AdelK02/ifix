"use client";

import React, { useState, useEffect } from "react";
import { Clock, Percent, ArrowRight, ShieldCheck } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function ExclusiveOffers() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 2, hours: 14, minutes: 45, seconds: 0 });

  useEffect(() => {
    // Target date: 2 days, 14 hours, 45 minutes from loading time
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);
    targetDate.setHours(targetDate.getHours() + 14);
    targetDate.setMinutes(targetDate.getMinutes() + 45);

    const interval = setInterval(() => {
      const difference = +targetDate - +new Date();
      
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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

  const timeBlocks = [
    { label: "days", value: timeLeft.days },
    { label: "hours", value: timeLeft.hours },
    { label: "minutes", value: timeLeft.minutes },
    { label: "seconds", value: timeLeft.seconds }
  ];

  return (
    <section id="exclusive-offers" className="py-20 sm:py-28 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Promo Box */}
        <div className="premium-card p-8 sm:p-12 md:p-16 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-extrabold uppercase tracking-wider">
                <Percent className="w-3.5 h-3.5" /> Seasonal Special
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  IFIX Care Membership. <br />
                  <span className="text-slate-400 dark:text-slate-500 font-normal">Get 15% off your first checkout.</span>
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
                  Resell purchases and repair bookings are eligible. Join our Kozhikode loyalty circle to access free periodic health checks for your Smart TVs and laundry setups.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 pt-2">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">15% Service Coupon</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500">Applicable on motor swaps or panel setups.</p>
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Lifetime Support Line</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500">Direct helpline for registered members.</p>
                </div>
              </div>
            </div>

            {/* Right side countdown timer */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-sm rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-6 sm:p-8 space-y-6 text-center shadow-sm">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                    Special Offer Ends In
                  </span>
                  <span className="text-xs font-bold text-rose-500">Limited priority slots remaining</span>
                </div>

                {/* Clock Grid */}
                <div className="grid grid-cols-4 gap-2.5">
                  {timeBlocks.map((block, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-2.5 flex flex-col items-center">
                      <span className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white font-mono">
                        {String(block.value).padStart(2, "0")}
                      </span>
                      <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">
                        {block.label}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={scrollToContact}
                  className="w-full py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  Apply Discount <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Verified reseller discount
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
