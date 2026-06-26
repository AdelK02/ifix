"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { Sun, Moon, Menu, X, Cpu } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section detection
      const sections = [
        "home",
        "categories",
        "featured-products",
        "why-choose-us",
        "services",
        "exclusive-offers",
        "customer-reviews",
        "store-locations",
        "contact-cta"
      ];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "categories", label: "Categories" },
    { id: "featured-products", label: "Products" },
    { id: "services", label: "Services" },
    { id: "exclusive-offers", label: "Offers" },
    { id: "store-locations", label: "Stores" },
  ];

  const scrollTo = (id: string) => {
    setIsOpen(false);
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:pt-6 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full transition-all duration-300 ${
          isScrolled
            ? "glass-nav shadow-sm py-2 px-6"
            : "bg-transparent py-4 px-4 border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand/Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-85"
            onClick={() => scrollTo("home")}
          >
            <Cpu className="w-5 h-5 text-primary" />
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              IFIX
            </span>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-xs font-medium tracking-wide transition-all cursor-pointer relative py-1 ${
                  activeSection === link.id
                    ? "text-primary"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">

            <button
              onClick={() => scrollTo("contact-cta")}
              className="px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs transition-all shadow-sm hover:shadow active:scale-98 cursor-pointer"
            >
              Book Service
            </button>
          </div>

          {/* Mobile controllers */}
          <div className="flex items-center gap-1 md:hidden">

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-72 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <span className="text-base font-extrabold text-slate-900 dark:text-white">
            IFIX Directory
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-left py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
                activeSection === link.id
                  ? "bg-slate-100 dark:bg-slate-800 text-primary"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact-cta")}
            className="mt-6 w-full py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs text-center transition-all shadow-sm"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </header>
  );
}
