"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CompanyLogoProps {
  companyId?: string;
  name?: string;
  shortName?: string;
  logoUrl?: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  variant?: "icon" | "full";
}

export function CompanyLogo({
  companyId = "",
  name = "",
  shortName = "",
  logoUrl = "",
  className = "",
  size = "md",
}: CompanyLogoProps) {
  const [imgError, setImgError] = useState(false);
  const id = companyId.toLowerCase().replace(/_/g, "-");

  const sizeStyles = {
    sm: "h-8 w-8 text-[9px]",
    md: "h-12 w-12 text-xs",
    lg: "h-16 w-16 text-sm",
    xl: "h-20 w-20 text-base",
    full: "h-14 w-full",
  };

  const renderSvg = () => {
    switch (id) {
      case "quick-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#00A651" />
            <path d="M54 22L30 52H48L42 78L68 46H50L54 22Z" fill="white" />
            <path d="M53 26L35 50H49L44 72L63 48H49L53 26Z" fill="#002B49" />
          </svg>
        );

      case "hepiyi-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#FF4500" />
            <circle cx="50" cy="50" r="28" fill="white" />
            <circle cx="40" cy="42" r="4" fill="#FF4500" />
            <circle cx="60" cy="42" r="4" fill="#FF4500" />
            <path d="M38 56C42 64 58 64 62 56" stroke="#FF4500" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      case "referans-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0B2545" />
            <path d="M30 25H53C62.4 25 70 32.6 70 42C70 49 65.5 55 59 57.5L70 75H57.5L48 58.5H41V75H30V25ZM41 35V48.5H51.5C55.1 48.5 58 45.6 58 42C58 38.4 55.1 35 51.5 35H41Z" fill="white" />
            <circle cx="70" cy="28" r="5" fill="#00A8E8" />
          </svg>
        );

      case "koru-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0F3D6E" />
            <path d="M50 18L74 28V48C74 64.5 63.5 78 50 82.5C36.5 78 26 64.5 26 48V28L50 18Z" fill="#F59E0B" fillOpacity="0.18" stroke="#F59E0B" strokeWidth="3.5" />
            <text x="50" y="55" fill="white" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">KORU</text>
          </svg>
        );

      case "mapfre-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#CC0000" />
            <circle cx="50" cy="38" r="12" fill="white" />
            <circle cx="38" cy="50" r="12" fill="white" />
            <circle cx="62" cy="50" r="12" fill="white" />
            <circle cx="50" cy="62" r="12" fill="white" />
            <circle cx="50" cy="50" r="6" fill="#CC0000" />
          </svg>
        );

      case "doga-sigorta":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#1B6B3A" />
            <path d="M52 18C37 20 28 33 28 46C28 56 37 63 48 63C60 63 70 53 70 38C70 26 62 18 52 18Z" fill="white" />
            <path d="M52 26C42 31 37 40 38 48C40 55 47 56 52 55C52 43 57 35 63 30C60 26 56 25 52 26Z" fill="#F97316" />
            <text x="50" y="82" fill="white" fontSize="15" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">DOĞA</text>
          </svg>
        );

      default: {
        const initialLetter = (shortName || name || "S").slice(0, 2).toUpperCase();
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0f1f3d" />
            <circle cx="50" cy="50" r="32" stroke="#3b82f6" strokeWidth="4" />
            <text x="50" y="58" fill="white" fontSize="24" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              {initialLetter}
            </text>
          </svg>
        );
      }
    }
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden shadow-sm flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105 bg-white p-1",
        sizeStyles[size],
        className
      )}
      title={name || shortName}
    >
      {!imgError && logoUrl ? (
        <img
          src={logoUrl}
          alt={name || shortName || "Sigorta Şirketi Logosu"}
          className="w-full h-full object-contain rounded-xl"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        renderSvg()
      )}
    </div>
  );
}
