"use client";

import { useState, useEffect } from "react";
import MainContent from "@/imports/Frame2147223612";

interface InteractiveContentProps {
  sectionRefs: {
    projects: React.RefObject<HTMLDivElement | null>;
    services: React.RefObject<HTMLDivElement | null>;
    manifesto: React.RefObject<HTMLDivElement | null>;
    resources: React.RefObject<HTMLDivElement | null>;
    howItWorks: React.RefObject<HTMLDivElement | null>;
    pricing: React.RefObject<HTMLDivElement | null>;
  };
  onButtonClick: (buttonName: string) => void;
}

export function InteractiveContent({ sectionRefs, onButtonClick }: InteractiveContentProps) {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section-id');
            if (sectionId) {
              setVisibleSections((prev) => new Set([...prev, sectionId]));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all section refs
    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, [sectionRefs]);

  return (
    <div
      className="[&_[data-name='Button']]:cursor-pointer [&_[data-name='Button']]:transition-all [&_[data-name='Button']]:duration-300 [&_[data-name='Button']:hover]:-translate-y-[2px] [&_[data-name='Button']:hover]:shadow-[0_10px_25px_rgba(242,101,34,0.3)] [&_[data-name='Button']:active]:translate-y-0 [&>div>*]:transition-opacity [&>div>*]:duration-[600ms] [&>div>*]:transition-transform [&>div>*]:ease-in-out [&_[data-name='Pricing']>*]:transition-transform [&_[data-name='Pricing']>*]:duration-300 [&_[class*='Frame']>div:hover]:scale-[1.02] [&_[class*='Frame']>div:hover]:transition-transform [&_[class*='Frame']>div:hover]:duration-300"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();
        
        // Handle button clicks
        if (text === "Book Now" || text === "Get Started") {
          onButtonClick("cta-primary");
        } else if (text === "View all works") {
          onButtonClick("view-works");
        } else if (text === "Start Now") {
          onButtonClick("start-now");
        } else if (text === "Learn More") {
          onButtonClick("learn-more");
        } else if (target.closest('[data-name="Button"]')) {
          onButtonClick("generic-button");
        }
      }}
    >
      <div className="relative">
        {/* Section markers for scroll navigation */}
        <div ref={sectionRefs.projects as React.RefObject<HTMLDivElement>} data-section-id="projects" className="absolute top-0" />
        <div ref={sectionRefs.services as React.RefObject<HTMLDivElement>} data-section-id="services" className="absolute top-[500px]" />
        <div ref={sectionRefs.manifesto as React.RefObject<HTMLDivElement>} data-section-id="manifesto" className="absolute top-[1000px]" />
        <div ref={sectionRefs.resources as React.RefObject<HTMLDivElement>} data-section-id="resources" className="absolute top-[1500px]" />
        <div ref={sectionRefs.howItWorks as React.RefObject<HTMLDivElement>} data-section-id="how-it-works" className="absolute top-[2000px]" />
        <div ref={sectionRefs.pricing as React.RefObject<HTMLDivElement>} data-section-id="pricing" className="absolute top-[2500px]" />
        
        <MainContent />
      </div>
    </div>
  );
}