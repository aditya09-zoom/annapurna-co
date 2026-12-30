"use client";
import { useEffect } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WNP78749";

/** Optional GA4 / GTM loader and non-PII conversion click tracker (Call, WhatsApp, Book Now). */
export default function Analytics() {
  useEffect(() => {
    const track = (event, label) => {
      if (typeof window === "undefined") return;
      if (typeof window.gtag === "function") window.gtag("event", event, { event_category: "engagement", event_label: label });
      if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, label });
    };

    const onClick = (e) => {
      const a = e.target.closest?.("a, button[type='submit']");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("phone_click", href);
      else if (href.includes("wa.me/")) track("whatsapp_click", "whatsapp");
      else if (href.includes("/contact")) track("book_cta_click", href);
      else if (a.type === "submit") track("enquiry_submit", "contact_form");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
        </>
      )}
      {GTM_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
          <Script id="gtm-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}</Script>
        </>
      )}
    </>
  );
}
