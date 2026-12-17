"use client";

import { FormEvent, useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { businessInfo, mainServices } from "@/data/business";
import { WHATSAPP_HREF } from "@/data/constants";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState(mainServices[0].title);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setPrepared(null);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!pickup.trim()) {
      setError("Please enter the pickup location.");
      return;
    }

    const text = [
      `Hello Abhinaye Ambulance Services, I need ambulance service.`,
      `Name: ${fullName.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Service: ${service}`,
      `Pickup: ${pickup.trim()}`,
      `Destination: ${destination.trim() || "To be confirmed"}`,
      message.trim() ? `Notes: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `${WHATSAPP_HREF}?text=${encodeURIComponent(text)}`;
    const mailtoUrl = `mailto:${businessInfo.email}?subject=${encodeURIComponent(
      `Ambulance Enquiry: ${service}`
    )}&body=${encodeURIComponent(text)}`;

    setPrepared({ whatsappUrl, mailtoUrl });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-[#092D78] mb-2">Send an Enquiry</h2>
      <p className="text-sm text-[#475569] mb-6">
        For immediate emergencies, please call{" "}
        <a href={businessInfo.telHref} className="font-bold text-[#D92727] underline">
          {businessInfo.phoneDisplay}
        </a>{" "}
        directly.
      </p>

      {prepared ? (
        <div
          role="status"
          className="bg-[#EFF7FF] border border-[#1456B8]/30 rounded-xl p-5 space-y-4"
        >
          <p className="font-bold text-[#092D78]">
            Enquiry Ready to Send via WhatsApp or Email
          </p>
          <p className="text-xs sm:text-sm text-[#475569]">
            WhatsApp should open automatically with your pre-filled message. If it did not
            open, click one of the direct buttons below:
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={prepared.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-bold text-sm px-4 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send via WhatsApp
            </a>
            <a
              href={prepared.mailtoUrl}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#092D78] hover:bg-[#1456B8] text-white font-bold text-sm px-4 py-3 rounded-xl transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send via Email
            </a>
          </div>
          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="text-xs font-semibold text-[#1456B8] underline"
          >
            Edit enquiry details
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {error && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-[#D92727] text-sm rounded-lg px-4 py-3"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="full-name" className="block text-sm font-medium text-[#172B4D] mb-1">
                Full Name *
              </label>
              <input
                id="full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
              />
            </div>

            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-[#172B4D] mb-1">
                Mobile Number *
              </label>
              <input
                id="mobile"
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="service-select" className="block text-sm font-medium text-[#172B4D] mb-1">
              Required Ambulance Service
            </label>
            <select
              id="service-select"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
            >
              {mainServices.map((item) => (
                <option key={item.slug} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pickup" className="block text-sm font-medium text-[#172B4D] mb-1">
                Pickup Location *
              </label>
              <input
                id="pickup"
                type="text"
                required
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Area / Hospital in Hyderabad"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
              />
            </div>

            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-[#172B4D] mb-1">
                Destination
              </label>
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Hospital / Outstation city"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="enquiry-msg" className="block text-sm font-medium text-[#172B4D] mb-1">
              Message
            </label>
            <textarea
              id="enquiry-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Patient condition, oxygen/ventilator need, or preferred time..."
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1456B8]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#092D78] hover:bg-[#1456B8] text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
          >
            <Send className="w-4 h-4" />
            SEND ENQUIRY
          </button>
        </form>
      )}
    </div>
  );
}
