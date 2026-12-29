"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { phoneLink, whatsappLink } from "@/config/site";
import { getRoom, enquiryMessage } from "@/data/rooms";

const today = () => new Date().toISOString().slice(0, 10);

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  else if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(v.name.trim())) e.name = "Name can only contain letters and spaces.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/\D/g, "");
  if (!/^[+]?[\d\s-]+$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 13) e.phone = "Enter a valid phone number (10–13 digits).";
  if (!v.checkIn) e.checkIn = "Choose a check-in date.";
  else if (v.checkIn < today()) e.checkIn = "Check-in cannot be in the past.";
  if (!v.checkOut) e.checkOut = "Choose a check-out date.";
  else if (v.checkIn && v.checkOut <= v.checkIn) e.checkOut = "Check-out must be after check-in.";
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 30) e.guests = "Enter a whole number of guests between 1 and 30.";
  if (v.message.trim().length < 5) e.message = "Please add a short message (at least 5 characters).";
  else if (v.message.length > 1000) e.message = "Message is too long (max 1000 characters).";
  return e;
}

const initial = { name: "", email: "", phone: "", checkIn: "", checkOut: "", guests: "2", message: "" };

function Field({ label, error, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
const inputCls = "w-full rounded-xl border border-navy/15 bg-bg/40 px-4 py-3 text-sm text-navy placeholder:text-ink-soft/60 outline-none transition focus:border-ocean focus:bg-white focus:ring-2 focus:ring-ocean/20";

export default function ContactForm({ defaultRoom = "" }) {
  const params = useSearchParams();
  const room = params.get("room") || defaultRoom;
  const [v, setV] = useState({ ...initial, message: getRoom(room || "") ? enquiryMessage(getRoom(room).name) : "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ type: "error", text: "Please fix the highlighted fields." });
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    const msg = [
      "*New enquiry – Annapurna Palace*",
      `Name: ${v.name.trim()}`,
      `Email: ${v.email.trim()}`,
      `Phone: ${v.phone.trim()}`,
      `Check-in: ${v.checkIn}`,
      `Check-out: ${v.checkOut}`,
      `Guests: ${v.guests}`,
      `Message: ${v.message.trim()}`,
    ].join("\n");
    const win = window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    if (!win) window.location.href = whatsappLink(msg);
    setStatus({ type: "success", text: "Opening WhatsApp with your enquiry. Please press Send in WhatsApp to deliver it to our team." });
  }

  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field id="name" label="Full Name" error={errors.name}><input id="name" name="name" autoComplete="name" placeholder="Your full name" className={inputCls} value={v.name} onChange={set("name")} {...aria("name")} /></Field>
      <Field id="email" label="Email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} value={v.email} onChange={set("email")} {...aria("email")} /></Field>
      <Field id="phone" label="Phone Number" error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" className={inputCls} value={v.phone} onChange={set("phone")} {...aria("phone")} /></Field>
      <Field id="guests" label="Number of Guests" error={errors.guests}><input id="guests" name="guests" type="number" min="1" max="30" inputMode="numeric" className={inputCls} value={v.guests} onChange={set("guests")} {...aria("guests")} /></Field>
      <Field id="checkIn" label="Check-in Date" error={errors.checkIn}><input id="checkIn" name="checkIn" type="date" min={today()} className={inputCls} value={v.checkIn} onChange={set("checkIn")} {...aria("checkIn")} /></Field>
      <Field id="checkOut" label="Check-out Date" error={errors.checkOut}><input id="checkOut" name="checkOut" type="date" min={v.checkIn || today()} className={inputCls} value={v.checkOut} onChange={set("checkOut")} {...aria("checkOut")} /></Field>
      <div className="sm:col-span-2">
        <Field id="message" label="Message / Stay Preferences" error={errors.message}><textarea id="message" name="message" rows={4} placeholder="Preferred room category (Sea Facing, Side Sea Facing, or Back Side), arrival time, or special requests..." className={inputCls} value={v.message} onChange={set("message")} {...aria("message")} /></Field>
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        {status.type === "success" && <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">{status.text}</p>}
        {status.type === "error" && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {status.text}
          </div>
        )}
      </div>
      <div className="flex flex-col items-center justify-center gap-2.5 pt-2 text-center sm:col-span-2">
        <div className="flex w-full items-center justify-center gap-3">
          <button
            type="submit"
            aria-label="Send enquiry on WhatsApp"
            title="Send enquiry on WhatsApp"
            className="btn flex-1 bg-[#25D366] text-white shadow-[0_8px_18px_-8px_rgba(37,211,102,0.65)] hover:bg-[#1ebe5d]"
          >
            <FaWhatsapp className="text-2xl" aria-hidden />
          </button>
          <a
            href={phoneLink}
            aria-label="Call Annapurna Palace"
            title="Call Now"
            className="btn btn-primary flex-1"
          >
            <FaPhoneAlt className="text-lg" aria-hidden />
          </a>
        </div>
        <p className="text-xs text-ink-soft">No advance payment on this form &middot; Direct reply from our hotel desk.</p>
      </div>
    </form>
  );
}
