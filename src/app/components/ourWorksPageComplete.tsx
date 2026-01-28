"use client";

import { useState } from "react";
import OurWorksBase from "@/imports/ourWorks-39-197";
import type { FilterType } from "@/components/projects";

interface OurWorksPageCompleteProps {
  onNavigate?: (section: string) => void;
  onCTAClick?: () => void;
  onBackToHome?: () => void;
  onProjectClick?: (projectName: string) => void;
}

interface Project {
  name: string;
  tags: string[];
  category: FilterType[];
}

const projects: Project[] = [
  {
    name: "BigCity Promotions",
    tags: ["Website Development", "Rebranding"],
    category: ["All", "Development", "Design"]
  },
  {
    name: "B Delivery",
    tags: ["Product Design", "Brand Identity"],
    category: ["All", "Design"]
  },
  {
    name: "Frame Collective",
    tags: ["Video Production", "Brand Films"],
    category: ["All", "Production"]
  },
  {
    name: "Pulse Media",
    tags: ["Social Media Design", "Campaign Creative"],
    category: ["All", "Design", "Writing & Strategy"]
  },
  {
    name: "Flux Motion",
    tags: ["Motion Design", "Animation"],
    category: ["All", "Production", "Design"]
  },
  {
    name: "Atlas Digital",
    tags: ["Web Design", "Website Development"],
    category: ["All", "Design", "Development"]
  }
];

export function OurWorksPageComplete({ onNavigate, onCTAClick, onBackToHome, onProjectClick }: OurWorksPageCompleteProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [, setHoveredNavItem] = useState<string | null>(null);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
  };

  const handleProjectClick = (projectName: string) => {
    if (onProjectClick) {
      onProjectClick(projectName);
    } else if (onCTAClick) {
      onCTAClick();
    }
  };

  return (
    <div 
      className="relative w-full"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();
        
        // Navigation clicks
        if (text === "Projects") {
          if (onNavigate) onNavigate("projects");
        } else if (text === "Services") {
          if (onNavigate) onNavigate("services");
        } else if (text === "Manifesto") {
          if (onNavigate) onNavigate("manifesto");
        } else if (text === "Resources") {
          if (onNavigate) onNavigate("resources");
        } else if (text === "How it works") {
          if (onNavigate) onNavigate("how-it-works");
        } else if (text === "Try intigly") {
          if (onCTAClick) onCTAClick();
        }
        
        // Project clicks (filter clicks are now handled by the OurWorksBase component)
        else if (projects.some(p => p.name === text) && text) {
          if (onProjectClick) {
            onProjectClick(text);
          } else if (onCTAClick) {
            onCTAClick();
          }
        }
        
        // Handle clicks on BigCity Promotions image/card
        const image269 = target.closest('[data-name="image 269"]');
        const frame40 = target.closest('div[class*="Frame40"]');
        
        if (image269 || frame40) {
          // Check if this is the BigCity Promotions card by looking for the title nearby
          const cardContainer = target.closest('div[class*="flex-col"][class*="gap-[16px]"]');
          if (cardContainer) {
            const projectTitle = Array.from(cardContainer.querySelectorAll('p')).find(
              p => p.textContent?.trim() === "BigCity Promotions"
            );
            if (projectTitle && onProjectClick) {
              onProjectClick("BigCity Promotions");
              return;
            }
          }
        }
        
        // Footer links
        else if (text === "contact@intigly.com" || text === "+91 9868092898") {
          console.log("Contact info clicked:", text);
        } else if (text === "Privacy policy" || text === "Terms of use") {
          console.log("Legal link clicked:", text);
        }
        
        // Social icons
        else if (target.closest('[class*="Frame10"]') || 
                 target.closest('[class*="Frame11"]') ||
                 target.closest('[class*="Frame14"]') ||
                 target.closest('[class*="Frame17"]')) {
          console.log("Social icon clicked");
        }
      }}
    >
      {/* Main content container - centered with symmetric left/right margins */}
      <div className="w-full mx-auto relative">
        {/* Base Figma Component with Interactive Styles */}
        <div 
          className="
            [&_[data-name='Button']]:transition-all 
            [&_[data-name='Button']]:duration-300 
            [&_[data-name='Button']:hover]:scale-105 
            [&_[data-name='Button']:hover]:shadow-[0_10px_25px_rgba(242,101,34,0.4)]
            [&_[data-name='Button']:active]:scale-[0.98]
            
            [&_[class*='Frame']_p[class*='text-[#151415]'][class*='text-[16px]']]:cursor-pointer
            [&_[class*='Frame']_p[class*='text-[#151415]'][class*='text-[16px]']]:transition-all
            [&_[class*='Frame']_p[class*='text-[#151415]'][class*='text-[16px]']]:duration-300
            [&_[class*='Frame']_p[class*='text-[#151415]'][class*='text-[16px]']:hover]:text-[#f26522]
            [&_[class*='Frame']_p[class*='text-[#151415]'][class*='text-[16px]']:hover]:-translate-y-[1px]
            
            [&_[class*='Frame37']_p]:cursor-pointer
            [&_[class*='Frame37']_p]:transition-all
            [&_[class*='Frame37']_p]:duration-300
            [&_[class*='Frame37']_p:hover]:text-[#f26522]
            [&_[class*='Frame37']_p:hover]:scale-105
            
            [&_[class*='rounded-[24px]']]:cursor-pointer
            [&_[class*='rounded-[24px]']]:transition-all
            [&_[class*='rounded-[24px]']]:duration-500
            [&_[class*='rounded-[24px]']:hover]:scale-[1.02]
            [&_[class*='rounded-[24px]']:hover]:shadow-[0_20px_60px_rgba(0,0,0,0.15)]
            [&_[class*='rounded-[24px]']:hover]:border-[#f26522]/30
            
            /* Make BigCity Promotions image clickable */
            [&_[data-name='image 269']]:cursor-pointer
            [&_[data-name='image 269']]:transition-all
            [&_[data-name='image 269']]:duration-300
            [&_[data-name='image 269']:hover]:opacity-90
            [&_[data-name='image 269']_img]:pointer-events-auto
            
            [&_[class*='from-[rgba(68,68,68,0.04)']]:cursor-pointer
            [&_[class*='from-[rgba(68,68,68,0.04)']]:transition-all
            [&_[class*='from-[rgba(68,68,68,0.04)']]:duration-300
            [&_[class*='from-[rgba(68,68,68,0.04)']:hover]:from-[rgba(242,101,34,0.1)]
            [&_[class*='from-[rgba(68,68,68,0.04)']:hover]:to-[rgba(242,101,34,0.05)]
            [&_[class*='from-[rgba(68,68,68,0.04)']:hover]:scale-105
            
            [&_p[class*='text-[#7d7b79]']]:cursor-pointer
            [&_p[class*='text-[#7d7b79]']]:transition-colors
            [&_p[class*='text-[#7d7b79]']]:duration-300
            [&_p[class*='text-[#7d7b79]']:hover]:text-[#f26522]
            
            [&_[class*='Frame12']>div]:cursor-pointer
            [&_[class*='Frame12']>div]:transition-all
            [&_[class*='Frame12']>div]:duration-300
            [&_[class*='Frame12']>div:hover]:scale-110
            [&_[class*='Frame12']>div:hover]:bg-[#f26522]/10
            
            [&_[class*='Frame48']]:animate-[projectCardEntry_0.6s_ease_forwards]
            [&_[class*='Frame48']]:opacity-0
            [&_[class*='Frame47']]:animate-[projectCardEntry_0.6s_ease_0.1s_forwards]
            [&_[class*='Frame47']]:opacity-0
            [&_[class*='Frame56']]:animate-[projectCardEntry_0.6s_ease_0.2s_forwards]
            [&_[class*='Frame56']]:opacity-0
            [&_[class*='Frame61']]:animate-[projectCardEntry_0.6s_ease_0.3s_forwards]
            [&_[class*='Frame61']]:opacity-0
            [&_[class*='Frame66']]:animate-[projectCardEntry_0.6s_ease_0.4s_forwards]
            [&_[class*='Frame66']]:opacity-0
            [&_[class*='Frame71']]:animate-[projectCardEntry_0.6s_ease_0.5s_forwards]
            [&_[class*='Frame71']]:opacity-0
          "
          onMouseOver={(e) => {
            const target = e.target as HTMLElement;
            const text = target.textContent?.trim();
            
            // Track hovered project
            if (projects.some(p => p.name === text)) {
              setHoveredProject(text || null);
            }
            
            // Track hovered nav item
            if (["Projects", "Services", "Manifesto", "Resources", "How it works"].includes(text || "")) {
              setHoveredNavItem(text || null);
            }
          }}
          onMouseOut={() => {
            setHoveredProject(null);
            setHoveredNavItem(null);
          }}
        >
          <OurWorksBase 
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            onProjectClick={handleProjectClick}
          />
        </div>
      </div>
      
      {/* Animation styles */}
      <style>{`
        /* Set max width for all image containers on Our Works page */
        [data-name="image 269"], [data-name="image 357"], [data-name="image 214"], 
        [data-name="image 358"], [data-name="image 359"], [data-name="image 360"] {
          max-width: 626px !important;
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromBottom {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      
      {/* Back to Home Button - Top Left */}
      {onBackToHome && (
        <button
          onClick={onBackToHome}
          className="fixed top-[120px] left-[70px] xl:left-[calc(50vw-650px)] z-50 bg-white hover:bg-[#f26522] text-[#f26522] hover:text-white 
            px-6 py-3 rounded-full shadow-lg border border-[#e8e8e8] hover:border-[#f26522]
            transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_25px_rgba(242,101,34,0.3)] 
            group animate-[slideInFromLeft_0.5s_ease_forwards]
            max-xl:left-[20px] max-xl:top-[100px] max-xl:px-4 max-xl:py-2"
        >
          <div className="flex items-center gap-2">
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[14px]">
              Back to Home
            </span>
          </div>
        </button>
      )}
      
      {/* Active Filter Indicator - Top Right */}
      {activeFilter !== "All" && (
        <div className="fixed top-[120px] right-[70px] xl:right-[calc(50vw-650px)] z-50 bg-white px-6 py-3 rounded-full 
          shadow-lg border border-[#e8e8e8] animate-[slideInFromBottom_0.3s_ease]
          max-xl:right-[20px] max-xl:top-[100px] max-xl:px-4 max-xl:py-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#f26522] rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
            <p className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[14px] text-[#f26522]">
              Showing: {activeFilter}
            </p>
            <button 
              onClick={() => setActiveFilter("All")}
              className="ml-2 text-[#7d7b79] hover:text-[#f26522] transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
      
      {/* Project Hover Tooltip - Bottom Center */}
      {hoveredProject && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 
          bg-[#151415] text-white px-6 py-3 rounded-full 
          shadow-[0_10px_40px_rgba(0,0,0,0.3)]
          animate-[slideInFromBottom_0.2s_ease]
          max-md:bottom-4 max-md:px-4 max-md:py-2">
          <p className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[14px] max-md:text-[12px]">
            Click to view <span className="text-[#f26522]">{hoveredProject}</span> details
          </p>
        </div>
      )}
    </div>
  );
}