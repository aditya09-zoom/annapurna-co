"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Global loading state for every `.btn` button/link: shows a spinner on click and blocks double clicks.
 * Internal page links stay in the loading state until the route changes; other actions
 * (WhatsApp, tel:, anchors, form checks) clear after a short delay.
 */
export default function ButtonLoader() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll(".btn[data-loading]").forEach((el) => el.removeAttribute("data-loading"));
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.(".btn");
      if (!el || el.hasAttribute("data-loading") || el.disabled) return;
      if (e.defaultPrevented && el.tagName !== "BUTTON") return;

      let delay = 1200;
      if (el.tagName === "A") {
        const href = el.getAttribute("href") || "";
        const internalPage = href.startsWith("/") && !href.startsWith("//");
        const url = internalPage ? new URL(href, location.href) : null;
        const samePage = url && url.pathname === location.pathname && url.search === location.search;
        if (internalPage && !samePage && el.target !== "_blank") delay = 8000; // cleared on route change
      }
      el.setAttribute("data-loading", "true");
      el.setAttribute("aria-busy", "true");
      setTimeout(() => { el.removeAttribute("data-loading"); el.removeAttribute("aria-busy"); }, delay);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
