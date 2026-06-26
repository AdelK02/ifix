"use client";

import React, { useState } from "react";
import { Mail, Phone, Clock, MapPin, Check, AlertCircle, HelpCircle, ChevronDown, Sparkles } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  deviceType: string;
  brand: string;
  slot: string;
  date: string;
  description: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  deviceType?: string;
  brand?: string;
  date?: string;
}

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Do you repair appliances at my home or take them to a workshop?",
    answer: "Over 90% of our repairs are completed right in your home. Our engineers travel in service vans equipped with diagnostic gear and spare parts. We only transport appliances to our workshop if complex micro-soldering or cleanroom panel repairs are required, at no extra pick-up/drop charge."
  },
  {
    id: 2,
    question: "What is your basic diagnostic fee?",
    answer: "We charge a standard inspection fee of $19 to diagnose the issue and provide a complete quote. If you choose to proceed with our recommended repair, this $19 fee is waived completely from your final bill."
  },
  {
    id: 3,
    question: "How long does a TV backlight or panel repair take?",
    answer: "A standard LED backlight replacement or minor panel circuit fix takes approximately 2 to 3 hours at your residence. If a motherboard swap or complex micro-soldering is needed, it may take 24 to 48 hours for laboratory servicing."
  },
  {
    id: 4,
    question: "Do you use genuine brand spare parts?",
    answer: "Yes, absolutely. We source spare parts directly from official manufacturer warehouses (Sony, Samsung, LG, Bosch, Whirlpool, etc.). Every replacement part comes with an official 90-day warranty card."
  },
  {
    id: 5,
    question: "Which washing machine models do you service?",
    answer: "We service all premium models: front load washers, top load washers, semi-automatic units, and dual washer-dryer combos. Our technicians are fully certified to handle inverter direct-drive motors and complex controller boards."
  }
];

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    deviceType: "",
    brand: "",
    slot: "morning",
    date: "",
    description: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(1); // Default first FAQ open

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    
    // Check 10-digit phone
    const phoneRegex = /^[0-9]{10}$/;
    const simplePhoneRegex = /^\+?[0-9]{7,15}$/; // wider check for demo
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!simplePhoneRegex.test(formData.phone.replace(/[\s-()]/g, ""))) {
      tempErrors.phone = "Enter a valid phone number";
    }

    if (!formData.deviceType) tempErrors.deviceType = "Please select device type";
    if (!formData.brand) tempErrors.brand = "Please select appliance brand";
    if (!formData.date) tempErrors.date = "Please select appointment date";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setToastMessage(`Booking Confirmed! An engineer will call you shortly at ${formData.phone} to confirm your appointment.`);
      // Reset form
      setFormData({
        name: "",
        phone: "",
        deviceType: "",
        brand: "",
        slot: "morning",
        date: "",
        description: ""
      });
      // Hide toast after 6 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 6000);
    }, 1500);
  };

  const toggleFaq = (id: number) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  const infoItems = [
    { icon: <Phone className="w-5 h-5 text-primary" />, title: "Call Direct Helpline", value: "+91 98764 43212", sub: "Toll-Free, 24/7 Support" },
    { icon: <Mail className="w-5 h-5 text-primary" />, title: "Email Support Desk", value: "services@ifixappliancepros.com", sub: "Inquiries answered in 1 hour" },
    { icon: <Clock className="w-5 h-5 text-primary" />, title: "Office & Service Hours", value: "Mon - Sun: 9:00 AM - 8:00 PM", sub: "Including holidays & weekends" },
    { icon: <MapPin className="w-5 h-5 text-primary" />, title: "Headquarters & Service Depot", value: "Palayam, Kozhikode, Kerala", sub: "Serving all major metro areas" }
  ];

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-primary mb-3">
            Service Booking & FAQs
          </h2>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Book In 60 Seconds
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Fill in the booking form below to secure a priority slots, or check the FAQs for immediate answers regarding our repairs.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form & Contacts */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-secondary animate-pulse-slow" /> Schedule Repair Visit
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-rose-500 focus:ring-rose-500/25"
                          : "border-slate-200 dark:border-slate-800 focus:ring-primary/25 focus:border-primary"
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit number"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-rose-500 focus:ring-rose-500/25"
                          : "border-slate-200 dark:border-slate-800 focus:ring-primary/25 focus:border-primary"
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Device Type */}
                  <div className="space-y-1.5">
                    <label htmlFor="deviceType" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Device Type
                    </label>
                    <select
                      id="deviceType"
                      name="deviceType"
                      value={formData.deviceType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 ${
                        errors.deviceType
                          ? "border-rose-500 focus:ring-rose-500/25"
                          : "border-slate-200 dark:border-slate-800 focus:ring-primary/25 focus:border-primary"
                      }`}
                    >
                      <option value="">Select appliance</option>
                      <option value="television">Television (TV)</option>
                      <option value="washing_machine">Washing Machine</option>
                    </select>
                    {errors.deviceType && (
                      <span className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.deviceType}
                      </span>
                    )}
                  </div>

                  {/* Appliance Brand */}
                  <div className="space-y-1.5">
                    <label htmlFor="brand" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Brand / Manufacturer
                    </label>
                    <select
                      id="brand"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 ${
                        errors.brand
                          ? "border-rose-500 focus:ring-rose-500/25"
                          : "border-slate-200 dark:border-slate-800 focus:ring-primary/25 focus:border-primary"
                      }`}
                    >
                      <option value="">Select brand</option>
                      <option value="samsung">Samsung</option>
                      <option value="lg">LG</option>
                      <option value="sony">Sony</option>
                      <option value="bosch">Bosch</option>
                      <option value="whirlpool">Whirlpool</option>
                      <option value="haier">Haier</option>
                      <option value="panasonic">Panasonic</option>
                      <option value="ifb">IFB</option>
                      <option value="other">Other Brand</option>
                    </select>
                    {errors.brand && (
                      <span className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.brand}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Preferred Date */}
                  <div className="space-y-1.5">
                    <label htmlFor="date" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 ${
                        errors.date
                          ? "border-rose-500 focus:ring-rose-500/25"
                          : "border-slate-200 dark:border-slate-800 focus:ring-primary/25 focus:border-primary"
                      }`}
                    />
                    {errors.date && (
                      <span className="text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.date}
                      </span>
                    )}
                  </div>

                  {/* Preferred Slot */}
                  <div className="space-y-1.5">
                    <label htmlFor="slot" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Preferred Time Slot
                    </label>
                    <select
                      id="slot"
                      name="slot"
                      value={formData.slot}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary"
                    >
                      <option value="morning">Morning (7:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (12:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 9:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Problem Description */}
                <div className="space-y-1.5">
                  <label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Describe the Issue (Optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="E.g., Screen flashes but no video display / Washer drum is not rotating / Water leak from bottom gasket..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-extrabold text-sm shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-75 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Confirm Inspection Slot"
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: FAQ accordions */}
          <div className="lg:col-span-5 space-y-8">
            {/* Direct Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {infoItems.map((item, idx) => (
                <div key={idx} className="glass rounded-2xl p-5 border border-slate-100 dark:border-slate-850 flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-400 dark:text-slate-500 text-[10px] uppercase tracking-wider">
                      {item.title}
                    </h5>
                    <p className="text-slate-900 dark:text-white font-black text-sm mt-1">
                      {item.value}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQs Accordion */}
            <div className="glass rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-secondary" /> Frequently Asked Questions
              </h3>
              
              <div className="space-y-3 pt-2">
                {faqs.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border-b border-slate-100 dark:border-slate-800/80 pb-3 last:border-0 last:pb-0"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full flex justify-between items-center text-left py-2 hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ml-2 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      
                      {isOpen && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1.5 pb-2 animate-fade-in">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Success Toast notification */}
      {showToast && (
        <div className="fixed bottom-8 right-4 sm:right-8 z-50 max-w-sm glass bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl animate-slide-up flex gap-4 items-start">
          <div className="p-2.5 rounded-full bg-emerald-500/10 text-emerald-400 flex-shrink-0">
            <Check className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-white">Booking Placed Successfully</h4>
            <p className="text-xs text-slate-400 leading-normal">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="text-[10px] font-bold text-primary hover:underline pt-2 inline-block cursor-pointer"
            >
              Dismiss Notification
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
