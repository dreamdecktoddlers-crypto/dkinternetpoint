"use client";

import { useState } from "react";
import { Phone, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/config";

const categoryOptions = [
  "Government Services (PAN, Aadhaar, Passport, Certificates)",
  "Travel Services (Train, Flight, Bus Booking)",
  "Printing & Photography (Print, Scan, Lamination, Photo)",
  "Banking & Digital (Money Transfer, AEPS, Recharge, Bills)",
  "Laptop Repair & Sales (Servicing, Upgrades, New & Refurbished Laptops)",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    category: categoryOptions[0],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [readyForWhatsApp, setReadyForWhatsApp] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }
    const digits = formData.mobile.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please describe your requirement briefly.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setReadyForWhatsApp(true);
    }, 250);
  };

  const whatsappText = `Hello DK Internet Point, my name is ${formData.fullName} (${formData.mobile}). Service Category: ${formData.category}. Requirement: ${formData.message}`;

  return (
    <div className="bg-white border border-[#DCE6F2] rounded-sm p-8">
      <div className="flex flex-col gap-1 pb-6 border-b border-[#DCE6F2]">
        <h2 className="font-heading text-2xl font-bold text-[#0052CC]">
          Send a Service Enquiry
        </h2>
        <p className="font-sans text-sm text-[#475569]">
          Tell us what you need help with and send your enquiry directly to our
          WhatsApp desk to confirm the document checklist or timing.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="pt-6 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="flex flex-col gap-1">
            <span className="font-sans text-xs font-semibold text-[#0F172A]">
              Full name <span className="text-[#0052CC]">*</span>
            </span>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              placeholder="e.g. Rajesh Kumar Sharma"
              className="w-full rounded-sm border border-[#C1C7D2] bg-white px-4 py-2.5 font-sans text-base text-[#0F172A] placeholder:text-[#475569] focus:border-[#0052CC] focus:outline-none focus:ring-1 focus:ring-[#0052CC]"
            />
            {errors.fullName && (
              <span className="text-xs text-red-600">{errors.fullName}</span>
            )}
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-sans text-xs font-semibold text-[#0F172A]">
              WhatsApp or Mobile Number <span className="text-[#0052CC]">*</span>
            </span>
            <div className="relative flex items-center">
              <Phone
                className="w-4 h-4 text-[#475569] absolute left-3"
                aria-hidden="true"
              />
              <input
                type="tel"
                inputMode="tel"
                value={formData.mobile}
                onChange={(e) =>
                  setFormData({ ...formData, mobile: e.target.value })
                }
                placeholder="+91 98765 43210"
                className="w-full rounded-sm border border-[#C1C7D2] bg-white pl-10 pr-4 py-2.5 font-sans text-base text-[#0F172A] placeholder:text-[#475569] focus:border-[#0052CC] focus:outline-none focus:ring-1 focus:ring-[#0052CC]"
              />
            </div>
            {errors.mobile && (
              <span className="text-xs text-red-600">{errors.mobile}</span>
            )}
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-sans text-xs font-semibold text-[#0F172A]">
            Service Category
          </span>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full rounded-sm border border-[#C1C7D2] bg-white px-4 py-2.5 font-sans text-base text-[#0F172A] focus:border-[#0052CC] focus:outline-none focus:ring-1 focus:ring-[#0052CC]"
          >
            {categoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-sans text-xs font-semibold text-[#0F172A]">
            Your Message or Requirement <span className="text-[#0052CC]">*</span>
          </span>
          <textarea
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Briefly describe the form, ticket route, or print job you need..."
            className="w-full rounded-sm border border-[#C1C7D2] bg-white px-4 py-2.5 font-sans text-base text-[#0F172A] placeholder:text-[#475569] focus:border-[#0052CC] focus:outline-none focus:ring-1 focus:ring-[#0052CC]"
          />
          {errors.message && (
            <span className="text-xs text-red-600">{errors.message}</span>
          )}
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <span className="font-sans text-sm text-[#475569]">
            Typical reply within 30 minutes during working hours.
          </span>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white px-6 py-3 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] disabled:opacity-60 transition-colors duration-150"
          >
            <span>{isSubmitting ? "Preparing..." : "Prepare Enquiry"}</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {readyForWhatsApp && (
          <div className="bg-[#EFF6FF] border border-[#C1C7D2] rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-5 h-5 text-[#155C45] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-sans text-sm text-[#0F172A]">
                Your enquiry is ready. Click below to send it directly to our
                WhatsApp desk (no automated backend submission is used).
              </span>
            </div>
            <a
              href={getWhatsAppUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#155C45] text-white px-5 py-2.5 rounded-sm font-sans text-sm font-semibold hover:opacity-95 shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
