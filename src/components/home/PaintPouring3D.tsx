"use client";

import React from "react";
import Image from "next/image";

export function PaintPouring3D() {
  return (
    <div className="relative w-full max-w-[480px] mx-auto flex items-center justify-center">
      {/* Ambient Fluid Glow matching the liquid paint */}
      <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-blue-700/25 rounded-3xl blur-2xl pointer-events-none" />

      {/* Clean, Frameless Animation Display */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
        {/* Soft edge blend overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        <Image
          src="/assets/animation/paint_pour.gif"
          alt="20 Litre Paint Bucket Pouring Animation"
          width={640}
          height={360}
          unoptimized
          priority
          className="w-full h-auto object-cover block"
        />
      </div>
    </div>
  );
}
