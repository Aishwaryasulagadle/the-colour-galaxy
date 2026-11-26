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
 * Uses /assets/logo/TCG_Logo.png (transparent) with fallback to /assets/logo/TCG_Logo.jpg
 */
export function BrandLogo({ 
  className = "h-12 w-auto", 
  width = 150, 
  height = 66,
  variant = "header" 
}: LogoProps) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Image
        src="/assets/logo/TCG_Logo.png"
        alt="The Colour Galaxy Official Logo"
        width={width}
        height={height}
        priority={variant === "header"}
        className="object-contain h-full w-auto max-h-14 brightness-105"
      />
    </div>
  );
}

/**
 * Bespoke Spray Gun & Atomizer Icon
 * Custom icon for Automotive Refinish and Bodyshops
 */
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

/**
 * Bespoke Dual-Action Sanding Disc Icon
 * Custom icon for Abrasives & Sanding
 */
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

/**
 * Bespoke Spectrophotometer & Shade Prism Icon
 * Custom icon for Colour Matching Solutions
 */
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

/**
 * Bespoke Heavy Machinery & Anti-Corrosion Shield Icon
 * Custom icon for Industrial Coatings
 */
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

/**
 * Bespoke Rotary Buffing & Optical Mirror Gloss Icon
 * Custom icon for Polishing & Detailing
 */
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
