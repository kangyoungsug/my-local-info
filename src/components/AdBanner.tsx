"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  slot?: string;
  className?: string;
}

export function AdBanner({ slot = "", className = "" }: AdBannerProps) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID?.trim() ?? "";
  const isConfigured = adsenseId.length > 0 && adsenseId !== "나중에_입력";

  useEffect(() => {
    if (!isConfigured) {
      return;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push or blocked ad script errors
    }
  }, [isConfigured]);

  if (!isConfigured) {
    return null;
  }

  return (
    <div className={className} aria-label="광고">
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={adsenseId}
        {...(slot ? { "data-ad-slot": slot } : {})}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
