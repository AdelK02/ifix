"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Clock, Percent, ArrowRight } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Deals() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 2, hours: 14, minutes: 45, seconds: 0 });

  useEffect(() => {
    // Generate a target date: 2 days, 14 hours, and 45 minutes from now.
    // This ensures the countdown is always ticking and active whenever the site is reviewed.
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
    const el = document.getElementById("contact");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  const timerItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hrs", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds }
  ];

  return (
    <section id="deals" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass rounded-3xl p-8 sm:p-16 border-2 border-primary/20 bg-gradient-to-br from-slate-900/5 via-slate-900/0 to-slate-900/5 dark:from-slate-900/50 dark:to-slate-950/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Promo Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/20 text-secondary w-fit text-xs font-extrabold uppercase tracking-wider animate-pulse">
                <Sparkles className="w-4 h-4" /> Monsoon Season Special Offer
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                Get 20% Off All Washing Machine Deep Cleans
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                High humidity during monsoon can cause internal mold growth and electrical short-circuits in front and top load washers. Protect your appliance today with our Deep Clean descaling.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">20% Direct Discount</h5>
                    <p className="text-xs text-slate-500">Applied automatically at billing</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">Free Calibration Check</h5>
                    <p className="text-xs text-slate-500">Includes free drum balance check</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
              <div className="glass bg-slate-900 dark:bg-slate-950/80 border border-slate-800 rounded-3xl p-8 shadow-2xl w-full max-w-sm space-y-6">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block mb-1">
                    Promotion Expires In:
                  </h4>
                  <span className="text-sm font-bold text-rose-400">Offer Limited to First 50 Customers</span>
                </div>

                {/* Countdown Cards */}
                <div className="grid grid-cols-4 gap-2">
                  {timerItems.map((item, idx) => (
                    <div key={idx} className="bg-slate-800/80 border border-slate-700/50 rounded-xl p-3 flex flex-col items-center justify-center">
                      <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                        {String(item.value).padStart(2, "0")}
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <button
                  onClick={scrollToContact}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-extrabold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:scale-102 transition-all cursor-pointer"
                >
                  Claim Offer Now <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-[10px] text-slate-500 font-semibold">
                  *Standard service Terms and Conditions apply.
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
