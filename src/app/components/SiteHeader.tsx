"use client";

import { useState } from "react";
import HeaderVisual from "@/imports/Frame2147223613";

interface SiteHeaderProps {
  onNavigate?: (section: string) => void;
  onCTAClick?: () => void;
  /** Optional extra classes for the outer wrapper (e.g. fixed/absolute positioning) */
  className?: string;
}

/**
 * Shared Intigly header used across all pages.
 * Renders the logo, navigation links, and "Try intigly" button from the
 * first-page design (Frame2147223613) and exposes navigation/CTA events.
 */
export function SiteHeader({ onNavigate, onCTAClick, className = "" }: SiteHeaderProps) {
  const [, setHoveredItem] = useState<string | null>(null);

  return (
    <div
      className={`relative top-[40px] transition-all duration-300
        [&_p:hover]:text-[#f26522]
        [&_p:hover]:-translate-y-[2px]
        [&_p]:transition-all [&_p]:duration-300
        [&_[data-name='Button']:hover]:scale-105
        [&_[data-name='Button']:hover]:transition-transform
        [&_[data-name='Button']:hover]:duration-300
        [&_[data-name='Button']:active]:scale-[0.98]
        ${className}`}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();

        if (!text) return;

        if (text === "Projects") {
          onNavigate?.("projects");
        } else if (text === "Services") {
          onNavigate?.("services");
        } else if (text === "Manifesto") {
          onNavigate?.("manifesto");
        } else if (text === "Resources") {
          onNavigate?.("resources");
        } else if (text === "How it works") {
          onNavigate?.("how-it-works");
        } else if (text === "Try intigly") {
          onCTAClick?.();
        }
      }}
      onMouseOver={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();
        if (text) setHoveredItem(text);
      }}
      onMouseOut={() => setHoveredItem(null)}
    >
      <div className="mx-auto">
        <HeaderVisual />
      </div>
    </div>
  );
}

