"use client";

import { useEffect, useRef, useState } from "react";
import { FaTimes, FaWhatsapp } from "react-icons/fa";
import { site, whatsappLink } from "@/config/site";

const STORAGE_KEY = "annapurna_welcome_popup_shown";
const today = () => new Date().toISOString().slice(0, 10);

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!/^[+]?[\d\s-]+$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 13) {
    e.phone = "Enter a valid 10–13 digit phone.";
  }
  if (!v.checkIn) e.checkIn = "Select check-in.";
  else if (v.checkIn < today()) e.checkIn = "Cannot be in the past.";
  if (!v.checkOut) e.checkOut = "Select check-out.";
  else if (v.checkIn && v.checkOut <= v.checkIn) e.checkOut = "Must be after check-in.";
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 30) e.guests = "1–30 guests.";
  return e;
}

const inputCls =
  "w-full rounded-xl border border-white/25 bg-white/95 px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-soft/70 outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/40";

export default function WelcomeContactPopup() {
  const [form, setForm] = useState({ name: "", phone: "", checkIn: "", checkOut: "", guests: "2", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Ignore storage restrictions
    }

    const timer = setTimeout(() => {
      if (dialog && !dialog.open) {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Ignore storage restrictions
        }
        dialog.showModal();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    };

    const handlePointerDown = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutsideRef.current = isOutside(e);
      }
    };

    const handlePointerUp = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) dialog.close();
  };

  const setField = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const msg = [
      `*Quick Stay Enquiry – ${site.name}*`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      ...(form.message.trim() ? [`Message: ${form.message.trim()}`] : []),
    ].join("\n");

    const win = window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    if (!win) window.location.href = whatsappLink(msg);
    setSent(true);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="welcome-contact-title"
      className="booking-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-3xl border border-gold/40 bg-navy p-0 text-white shadow-2xl"
    >
      <div
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/images/rooms/rooms-banner.webp')" }}
      >
        <div className="relative z-10 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 rounded-2xl bg-white/85 p-3.5 text-navy backdrop-blur-[2px]">
            <div>
              <span className="inline-block rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy">
                Plan Your Puri Stay
              </span>
              <h1 id="welcome-contact-title" className="mt-1.5 font-display text-xl font-semibold text-navy sm:text-2xl">
                Quick Booking Enquiry
              </h1>
              <p className="mt-0.5 text-xs text-ink-soft">
                {site.name} &middot; New Marine Drive Road, Puri
              </p>
            </div>
            <button
              type="button"
              autofocus
              onClick={closeModal}
              aria-label="Close enquiry popup"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/20 bg-white text-navy transition hover:border-gold hover:bg-gold hover:text-navy cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>

          <form onSubmit={onSubmit} noValidate className="mt-3 grid gap-3 rounded-2xl bg-white/85 p-4 text-navy backdrop-blur-[2px] sm:grid-cols-2">
            <div>
              <label htmlFor="welcome-name" className="mb-1 block text-xs font-semibold text-navy">
                Full Name
              </label>
              <input
                id="welcome-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={inputCls}
                value={form.name}
                onChange={setField("name")}
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="welcome-phone" className="mb-1 block text-xs font-semibold text-navy">
                Phone Number
              </label>
              <input
                id="welcome-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91 98765 43210"
                className={inputCls}
                value={form.phone}
                onChange={setField("phone")}
              />
              {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="welcome-checkin" className="mb-1 block text-xs font-semibold text-navy">
                Check-in
              </label>
              <input
                id="welcome-checkin"
                type="date"
                min={today()}
                className={inputCls}
                value={form.checkIn}
                onChange={setField("checkIn")}
              />
              {errors.checkIn && <p className="mt-1 text-xs font-medium text-red-600">{errors.checkIn}</p>}
            </div>

            <div>
              <label htmlFor="welcome-checkout" className="mb-1 block text-xs font-semibold text-navy">
                Check-out
              </label>
              <input
                id="welcome-checkout"
                type="date"
                min={form.checkIn || today()}
                className={inputCls}
                value={form.checkOut}
                onChange={setField("checkOut")}
              />
              {errors.checkOut && <p className="mt-1 text-xs font-medium text-red-600">{errors.checkOut}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="welcome-guests" className="mb-1 block text-xs font-semibold text-navy">
                Guests
              </label>
              <input
                id="welcome-guests"
                type="number"
                min="1"
                max="30"
                className={inputCls}
                value={form.guests}
                onChange={setField("guests")}
              />
              {errors.guests && <p className="mt-1 text-xs font-medium text-red-600">{errors.guests}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="welcome-msg" className="mb-1 block text-xs font-semibold text-navy">
                Room / Stay Preference (optional)
              </label>
              <textarea
                id="welcome-msg"
                rows={2}
                placeholder="e.g., Sea Facing AC Room, Family Triple Room..."
                className={inputCls}
                value={form.message}
                onChange={setField("message")}
              />
            </div>

            {sent && (
              <p role="status" className="rounded-xl bg-green-600 px-3 py-2 text-xs font-medium text-white sm:col-span-2">
                Opening WhatsApp with your enquiry. Please press Send in WhatsApp.
              </p>
            )}

            <div className="pt-1 sm:col-span-2">
              <button
                type="submit"
                className="btn btn-sm w-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe5d]"
              >
                <FaWhatsapp className="text-base" aria-hidden /> Send Enquiry on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}
