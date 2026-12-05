"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark" | "default";
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  showSlogan?: boolean;
}

export function Logo({
  className,
  variant = "default",
  size = "md",
  href = "/",
  showSlogan = true,
}: LogoProps) {
  const isDark = variant === "dark";

  const sizeStyles = {
    sm: {
      height: 52,
      width: 140,
    },
    md: {
      height: 68,
      width: 180,
    },
    lg: {
      height: 85,
      width: 225,
    },
    xl: {
      height: 106,
      width: 280,
    },
  }[size];

  const logoSvg = isDark ? "/images/logo-dark.svg" : "/images/logo.svg";

  const content = (
    <div className={cn("inline-flex items-center group select-none transition-transform duration-200 hover:scale-[1.02]", className)}>
      <Image
        src={logoSvg}
        alt="CMN Global Sigorta Aracılık Hizmetleri - Güvende Tutar"
        width={sizeStyles.width}
        height={sizeStyles.height}
        className="h-12 sm:h-14 lg:h-16 w-auto object-contain shrink-0"
        priority
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
}
