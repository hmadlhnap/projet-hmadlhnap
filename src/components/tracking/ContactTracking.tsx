"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { addAdName, readAdName, trackContact } from "@/lib/tracking";

/** Counts clicks on every WhatsApp, phone and email link of the website. */
export default function ContactTracking(): null {
  const pathname = usePathname();

  useEffect(() => {
    readAdName(window.location.search);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;

      if (!link) {
        return;
      }

      if (link.hostname === "wa.me") {
        link.href = addAdName(link.href);
        trackContact("whatsapp");
      } else if (link.protocol === "tel:") {
        trackContact("phone");
      } else if (link.protocol === "mailto:") {
        trackContact("email");
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
