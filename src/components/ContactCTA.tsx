"use client";

import React, { useState } from "react";
import { Check, AlertCircle, HelpCircle, ChevronDown, Mail, Phone, Clock, MessageSquare } from "lucide-react";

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

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: "Do you repair appliances at my home or at the support center?",
    answer: "Over 90% of our diagnostics and repairs are completed directly at your residence in Kozhikode. Our certified engineers carry complete tool kits. We only transport units to our central depot for advanced motherboard micro-soldering or calibration."
  },
  {
    id: 2,
    question: "What brands of smart TVs do you resell and service?",
    answer: "We are authorized resellers and service providers for Sony, LG, Samsung, and Panasonic smart televisions. We source authentic panel modules, backlights, and boards directly from manufacturer warehouses."
  },
  {
    id: 3,
    question: "Do you use genuine brand replacement components?",
    answer: "Yes, absolutely. We use 100% original manufacturer spare parts. Every replacement component we install is verified by serial number and backed by our formal 90-day protection warranty."
  },
  {
    id: 4,
    question: "What is your basic diagnostic inspection fee?",
    answer: "We charge a minor diagnostic check fee of ₹299 to inspect and provide a full repair quote. If you choose to go ahead with the repair, this inspection fee is waived completely from your bill."
  }
];

export default function ContactCTA() {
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
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-()]/g, ""))) {
      tempErrors.phone = "Enter a valid phone number";
    }

    if (!formData.deviceType) tempErrors.deviceType = "Select a device type";
    if (!formData.brand) tempErrors.brand = "Select a brand";
    if (!formData.date) tempErrors.date = "Select an inspection date";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setToastMessage(`Booking placed successfully! An IFIX consultant will contact you at ${formData.phone} within 15 minutes.`);
      
      setFormData({
        name: "",
        phone: "",
        deviceType: "",
        brand: "",
        slot: "morning",
        date: "",
        description: ""
      });

      setTimeout(() => setShowToast(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact-cta" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-200 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
            Service Booking
          </h4>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Schedule a Diagnostic Visit
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Select your appliance type and choice of brand to secure a certified engineer visit today.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Booking Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="premium-card p-6 sm:p-10 border border-slate-200 dark:border-slate-800">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="E.g., Devadas K."
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary ${
                        errors.name ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[10px] text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="E.g., +91 98460 XXXXX"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary ${
                        errors.phone ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Device Type */}
                  <div className="space-y-1.5">
                    <label htmlFor="deviceType" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Device Type
                    </label>
                    <select
                      id="deviceType"
                      name="deviceType"
                      value={formData.deviceType}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary ${
                        errors.deviceType ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <option value="">Select Category</option>
                      <option value="television">Smart TV</option>
                      <option value="washing_machine">Washing Machine</option>
                    </select>
                    {errors.deviceType && (
                      <span className="text-[10px] text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.deviceType}
                      </span>
                    )}
                  </div>

                  {/* Brand */}
                  <div className="space-y-1.5">
                    <label htmlFor="brand" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Brand / Manufacturer
                    </label>
                    <select
                      id="brand"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary ${
                        errors.brand ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <option value="">Select Brand</option>
                      <option value="sony">Sony</option>
                      <option value="samsung">Samsung</option>
                      <option value="lg">LG</option>
                      <option value="bosch">Bosch</option>
                      <option value="whirlpool">Whirlpool</option>
                      <option value="ifb">IFB</option>
                      <option value="panasonic">Panasonic</option>
                    </select>
                    {errors.brand && (
                      <span className="text-[10px] text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.brand}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Date */}
                  <div className="space-y-1.5">
                    <label htmlFor="date" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-750 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary ${
                        errors.date ? "border-rose-500" : "border-slate-200 dark:border-slate-800"
                      }`}
                    />
                    {errors.date && (
                      <span className="text-[10px] text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.date}
                      </span>
                    )}
                  </div>

                  {/* Slot */}
                  <div className="space-y-1.5">
                    <label htmlFor="slot" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Time Slot
                    </label>
                    <select
                      id="slot"
                      name="slot"
                      value={formData.slot}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option value="morning">Morning (7:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (12:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label htmlFor="description" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Symptom Description (Optional)
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={2}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="E.g., Screen displays line segments / washing machine won't drain water..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs tracking-wider transition-all disabled:opacity-75 flex items-center justify-center gap-1.5 shadow-sm active:scale-98 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Schedule Diagnostic Now"
                  )}
                </button>

              </form>
            </div>
          </div>

          {/* FAQ & Support Channels (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Lines */}
            <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 space-y-4">
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                Direct Channels
              </h4>
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-primary">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Reseller & Service Hotline</span>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">+91 98460 55500</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-primary">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Email Desk</span>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">calicut@ifixappliance.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="premium-card p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 bg-white dark:bg-slate-950/80">
              <h3 className="text-sm font-extrabold text-slate-850 dark:text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4.5 h-4.5 text-primary" /> FAQ Support
              </h3>
              
              <div className="space-y-3 pt-2">
                {faqs.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border-b border-slate-100 dark:border-slate-850 pb-2.5 last:border-0 last:pb-0"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                        className="w-full flex justify-between items-center text-left py-1 hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="font-extrabold text-[11px] text-slate-850 dark:text-slate-200">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 flex-shrink-0 ml-2 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      
                      {isOpen && (
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1.5">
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

      {/* Floating minimalist toast */}
      {showToast && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-lg flex gap-3 items-start animate-slide-up">
          <div className="p-1.5 rounded-full bg-emerald-500/10 text-emerald-500 flex-shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-slate-950 dark:text-white">Request Lodged</h4>
            <p className="text-[10px] text-slate-550 dark:text-slate-400 leading-normal">{toastMessage}</p>
          </div>
        </div>
      )}
    </section>
  );
}
