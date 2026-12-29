"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaCheckCircle, FaRegCalendarCheck, FaTimes, FaUsers, FaWhatsapp } from "react-icons/fa";
import { officialRoomTariffs, formatExactPrice, enquiryMessage } from "@/data/rooms";
import { whatsappLink } from "@/config/site";

const today = () => new Date().toISOString().slice(0, 10);

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!/^[+]?[\d\s-]+$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 13) {
    e.phone = "Enter a valid 10–13 digit phone number.";
  }
  if (!v.checkIn) e.checkIn = "Select check-in date.";
  else if (v.checkIn < today()) e.checkIn = "Cannot be in the past.";
  if (!v.checkOut) e.checkOut = "Select check-out date.";
  else if (v.checkIn && v.checkOut <= v.checkIn) e.checkOut = "Must be after check-in.";
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 30) e.guests = "1–30 guests.";
  return e;
}

const inputCls =
  "w-full rounded-xl border border-navy/15 bg-bg/40 px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-soft/60 outline-none transition focus:border-ocean focus:bg-white focus:ring-2 focus:ring-ocean/20";

export default function RoomPricesBookingGrid() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", guests: "2", checkIn: "", checkOut: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const openModal = (room) => {
    setSelectedRoom(room);
    setErrors({});
    setSent(false);
    setForm((prev) => ({
      ...prev,
      message: enquiryMessage(room.name),
    }));
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedRoom(null);
      setErrors({});
      setSent(false);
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

  const setField = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const msg = [
      "*Room Booking Enquiry – Annapurna Palace*",
      `Room: ${selectedRoom?.name || "Room Enquiry"}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      ...(form.message.trim() ? [`Notes: ${form.message.trim()}`] : []),
    ].join("\n");

    const win = window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    if (!win) window.location.href = whatsappLink(msg);
    setSent(true);
  };

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {officialRoomTariffs.map((room) => (
          <article key={room.id} id={room.id} className="card beam flex h-full scroll-mt-28 flex-col overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
              <Image
                src={room.image}
                alt={room.alt}
                fill
                sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.7rem] font-bold text-navy">
                {room.label}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="text-lg font-semibold leading-snug text-navy md:text-xl">{room.name}</h3>

              {room.price !== null ? (
                <div className="mt-3">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-3xl font-semibold text-ocean">
                      {formatExactPrice(room.price)}
                    </span>
                    <span className="text-sm text-ink-soft">/ night</span>
                    {room.originalPrice && (
                      <span className="text-sm text-ink-soft line-through">
                        {formatExactPrice(room.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    {room.plan} &middot; Excl. taxes
                  </p>
                </div>
              ) : (
                <div className="mt-3">
                  <p className="font-display text-2xl font-semibold text-ocean">Enquire for Price</p>
                  <p className="mt-0.5 text-xs text-ink-soft">{room.plan} &middot; Subject to availability</p>
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{room.description}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-navy">
                <li className="flex items-center gap-2">
                  <FaUsers className="text-ocean" aria-hidden />
                  {room.guests} ({room.bed})
                </li>
                {room.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <FaCheckCircle className="text-ocean" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => openModal(room)}
                  className="btn btn-primary btn-sm w-full"
                >
                  <FaRegCalendarCheck aria-hidden />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Compact Booking Contact Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="booking-modal-title"
        className="booking-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-3xl border border-navy/15 bg-white p-0 text-navy shadow-2xl"
      >
        {selectedRoom && (
          <div>
            <div className="flex items-start justify-between gap-3 bg-navy px-5 py-4 text-white">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">Quick Booking Enquiry</p>
                <h1 id="booking-modal-title" className="mt-0.5 truncate font-display text-lg font-semibold !text-white">
                  {selectedRoom.name}
                </h1>
                <p className="text-xs text-white/80">
                  {selectedRoom.price !== null
                    ? `${formatExactPrice(selectedRoom.price)} / night (excl. taxes)`
                    : "Contact us for seasonal tariff & availability"}
                </p>
              </div>
              <button
                type="button"
                autofocus
                onClick={closeModal}
                aria-label="Close booking form"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:border-gold hover:bg-gold hover:text-navy cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={onSubmit} noValidate className="grid gap-3 p-5 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-name" className="mb-1 block text-xs font-semibold text-navy">
                  Full Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className={inputCls}
                  value={form.name}
                  onChange={setField("name")}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="modal-phone" className="mb-1 block text-xs font-semibold text-navy">
                  Phone Number
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  className={inputCls}
                  value={form.phone}
                  onChange={setField("phone")}
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="modal-checkin" className="mb-1 block text-xs font-semibold text-navy">
                  Check-in
                </label>
                <input
                  id="modal-checkin"
                  type="date"
                  min={today()}
                  className={inputCls}
                  value={form.checkIn}
                  onChange={setField("checkIn")}
                />
                {errors.checkIn && <p className="mt-1 text-xs text-red-600">{errors.checkIn}</p>}
              </div>

              <div>
                <label htmlFor="modal-checkout" className="mb-1 block text-xs font-semibold text-navy">
                  Check-out
                </label>
                <input
                  id="modal-checkout"
                  type="date"
                  min={form.checkIn || today()}
                  className={inputCls}
                  value={form.checkOut}
                  onChange={setField("checkOut")}
                />
                {errors.checkOut && <p className="mt-1 text-xs text-red-600">{errors.checkOut}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="modal-guests" className="mb-1 block text-xs font-semibold text-navy">
                  Guests
                </label>
                <input
                  id="modal-guests"
                  type="number"
                  min="1"
                  max="30"
                  className={inputCls}
                  value={form.guests}
                  onChange={setField("guests")}
                />
                {errors.guests && <p className="mt-1 text-xs text-red-600">{errors.guests}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="modal-message" className="mb-1 block text-xs font-semibold text-navy">
                  Message (optional)
                </label>
                <textarea
                  id="modal-message"
                  rows={2}
                  className={inputCls}
                  value={form.message}
                  onChange={setField("message")}
                />
              </div>

              {sent && (
                <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-xs font-medium text-green-800 sm:col-span-2">
                  Opening WhatsApp with your booking enquiry. Press Send in WhatsApp to confirm.
                </p>
              )}

              <div className="flex flex-col items-center justify-center gap-2 pt-1 sm:col-span-2">
                <button
                  type="submit"
                  className="btn btn-sm w-full bg-[#25D366] text-white shadow-md hover:bg-[#1ebe5d]"
                >
                  <FaWhatsapp className="text-base" aria-hidden /> Send Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        )}
      </dialog>
    </>
  );
}
