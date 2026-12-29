"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaExpandAlt, FaTimes } from "react-icons/fa";
import { uniqueGalleryImages } from "@/data/gallery";
import SectionHeading from "./SectionHeading";

export default function GalleryGrid() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const currentImage = selectedIndex !== null ? uniqueGalleryImages[selectedIndex] ?? null : null;

  const openLightbox = (index) => {
    setSelectedIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) dialog.close();
  };

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + uniqueGalleryImages.length) % uniqueGalleryImages.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % uniqueGalleryImages.length
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedIndex(null);
    };

    const handleKeyDown = (e) => {
      if (!dialog.open) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + uniqueGalleryImages.length) % uniqueGalleryImages.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % uniqueGalleryImages.length
        );
      }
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
    dialog.addEventListener("keydown", handleKeyDown);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("keydown", handleKeyDown);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <section className="section-y bg-white" aria-labelledby="gallery-grid-h">
      <div className="container-x">
        <SectionHeading
          id="gallery-grid-h"
          title="Hotel &amp; Room Photos"
          intro="Browse our rooms, exterior, lobby, terrace, and coastal surroundings."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
          {uniqueGalleryImages.map((img, index) => (
            <button
              key={img.src}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Open photo ${index + 1}: ${img.alt}`}
              className="beam group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy/5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover cursor-pointer"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 32vw, 48vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span
                className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy opacity-0 shadow-md transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <FaExpandAlt className="text-sm" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={currentImage ? currentImage.alt : "Photo preview"}
        className="booking-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-navy p-0 text-white shadow-2xl"
      >
        {currentImage && (
          <div className="relative">
            <button
              type="button"
              autofocus
              onClick={closeLightbox}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-navy/80 text-white shadow-lg transition hover:bg-gold hover:text-navy cursor-pointer"
            >
              <FaTimes />
            </button>

            <div className="relative aspect-[4/3] max-h-[82dvh] w-full bg-black/40">
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="(min-width: 1024px) 896px, 95vw"
                className="object-contain"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-navy/80 text-white shadow-lg transition hover:bg-gold hover:text-navy cursor-pointer"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-navy/80 text-white shadow-lg transition hover:bg-gold hover:text-navy cursor-pointer"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
