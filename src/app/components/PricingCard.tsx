"use client";

import { useState } from "react";
import PricingCardBase from "@/imports/PricingCardBase";

interface PricingCardProps {
  onStartClick: () => void;
}

export function PricingCard({ onStartClick }: PricingCardProps) {
  const [isAnnual, setIsAnnual] = useState(false);
  const monthlyPrice = 12500;
  const annualPrice = Math.floor(monthlyPrice * 0.7); // 30% discount

  return (
    <div 
      className="w-full max-w-[650px] mx-auto group"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();
        
        // Handle Start Now button click
        if (text === "Start Now") {
          onStartClick();
        }
        
        // Handle switch toggle
        if (target.closest('[data-name="Switch"]') || 
            target.textContent?.includes("Monthly Billing") || 
            target.textContent?.includes("Annual Billing")) {
          setIsAnnual(!isAnnual);
        }
      }}
    >
      <div className={`relative animate-[fadeInScale_0.6s_ease_forwards] ${isAnnual ? "annual-mode" : ""}`}>
        {/* Display dynamic pricing */}
        {isAnnual && (
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            <div className="text-center" style={{ transform: 'rotate(90deg) translateY(-250px)' }}>
              <div className="animate-[priceChange_0.5s_ease]">
                <p className="font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#f9f6f2] text-[48px] leading-none">
                  ${annualPrice.toLocaleString()}
                  <span className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[16px] ml-1">/month</span>
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Wrapper with button and service tag interactions */}
        <div className="[&_[data-name='Button']]:cursor-pointer [&_[data-name='Button']]:transition-all [&_[data-name='Button']]:duration-300 [&_[data-name='Button']:hover]:-translate-y-[3px] [&_[data-name='Button']:hover]:scale-105 [&_[data-name='Button']:hover]:shadow-[0_15px_35px_rgba(242,101,34,0.4)] [&_[data-name='Button']:active]:-translate-y-[1px] [&_[data-name='Button']:active]:scale-[1.02] [&_[data-name='Switch']]:cursor-pointer [&_[data-name='Switch']]:transition-all [&_[data-name='Switch']]:duration-300 [&_[data-name='Switch']:hover]:scale-105 [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']]:cursor-pointer [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']]:transition-all [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']]:duration-300 [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']:hover]:bg-[rgba(255,255,255,0.15)] [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']:hover]:border-[rgba(242,101,34,0.6)] [&_[class*='Frame']_[class*='flex-col'][class*='px-[16px]']:hover]:-translate-y-[2px]">
          <PricingCardBase />
        </div>
      </div>
    </div>
  );
}