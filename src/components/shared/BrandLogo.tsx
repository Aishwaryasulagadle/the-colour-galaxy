import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  variant?: "header" | "footer" | "icon";
}

/**
 * Official Brand Logo for The Colour Galaxy
 * Renders /assets/logo/TCG_Logo.png directly without an enclosing box.
 */
export function BrandLogo({
  className = "h-14 sm:h-16 w-auto",
  width = 220,
  height = 88,
  variant = "header",
}: LogoProps) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <Image
        src="/assets/logo/TCG_Logo.png"
        alt="The Colour Galaxy Official Logo"
        width={width}
        height={height}
        priority={variant === "header"}
        className="object-contain h-full w-auto brightness-110 drop-shadow-[0_2px_8px_rgba(255,255,255,0.16)]"
      />
    </div>
  );
}

export function SprayGunIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 3h7v3H3z" />
      <path d="M6 6v3l3 4v7h3v-8l-3-4" />
      <path d="M10 3l3-2h4l-2 5h-5" />
      <path d="M12 10h5l3 3-2 3h-4" />
      <circle cx="19" cy="18" r="2" />
      <path d="M2 14h2" />
      <path d="M1 18h3" />
    </svg>
  );
}

export function SandingDiscIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="6" r="1" fill="currentColor" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
      <circle cx="6" cy="12" r="1" fill="currentColor" />
      <circle cx="18" cy="12" r="1" fill="currentColor" />
      <circle cx="7.75" cy="7.75" r="1" fill="currentColor" />
      <circle cx="16.25" cy="16.25" r="1" fill="currentColor" />
      <circle cx="7.75" cy="16.25" r="1" fill="currentColor" />
      <circle cx="16.25" cy="7.75" r="1" fill="currentColor" />
    </svg>
  );
}

export function SpectroShadeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="12 2 2 22 22 22" />
      <path d="M12 2v20" opacity="0.4" />
      <path d="M8 14h8" />
      <circle cx="12" cy="10" r="2" fill="currentColor" />
      <path d="M17 10l5-2" />
      <path d="M18 13l4 1" />
      <path d="M17 16l5 4" />
    </svg>
  );
}

export function IndustrialShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
      <path d="M9 12l2 2 4-4" />
      <path d="M12 6v2" />
      <path d="M12 16v2" />
    </svg>
  );
}

export function RotaryBufferIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <ellipse cx="12" cy="16" rx="9" ry="5" />
      <path d="M7 16v-3a5 5 0 0 1 10 0v3" />
      <rect x="10" y="3" width="4" height="6" rx="1" />
      <path d="M5 6l2 2" />
      <path d="M19 6l-2 2" />
      <circle cx="12" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
