"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";

/** POPIA cookie consent banner, colour-coded to the Cape Town Trips palette. */
export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setShowBanner(true);
      }
    } catch {
      /* localStorage unavailable */
    }
  }, []);

  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore storage errors */
    }
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and POPIA privacy consent"
      className="fixed bottom-4 left-4 right-4 z-[60] sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-md"
    >
      <div className="rounded-card border border-white/15 border-t-4 border-t-sunbird-gold bg-cape-slate/95 p-6 text-white shadow-lift backdrop-blur-md">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-full bg-ocean-teal text-sunbird-gold">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h3 className="font-heading text-[1.1rem] font-extrabold text-white">
              Cookies &amp; Privacy (POPIA)
            </h3>
          </div>

          <p className="text-[0.92rem] leading-relaxed text-white/80!">
            We use cookies to keep this site running smoothly and improve your experience, in line with POPIA. Choose an option below to continue.
          </p>

          <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="flex-1 cursor-pointer rounded-full bg-sunbird-gold px-5 py-2.5 text-[0.9rem] font-black text-cape-slate transition hover:-translate-y-0.5 hover:bg-[#f7c25d]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="flex-1 cursor-pointer rounded-full border-[1.5px] border-white/60 px-5 py-2.5 text-[0.9rem] font-black text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
