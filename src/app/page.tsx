"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { HeroBackground } from "@/components/sections";
import { InteractiveHeader } from "@/app/components/InteractiveHeader";
import { InteractiveContent } from "@/app/components/InteractiveContent";
import { CTAModal } from "@/app/components/CTAModal";
import { asteriskPath } from "@/components/icons";

export default function HomePage() {
  const router = useRouter();
  const pathname = usePathname();

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
  });

  const sectionRefs = {
    projects: useRef<HTMLDivElement | null>(null),
    services: useRef<HTMLDivElement | null>(null),
    manifesto: useRef<HTMLDivElement | null>(null),
    resources: useRef<HTMLDivElement | null>(null),
    howItWorks: useRef<HTMLDivElement | null>(null),
    pricing: useRef<HTMLDivElement | null>(null),
  };

  const handleNavigation = (section: string) => {
    if (section === "projects") {
      router.push("/projects");
    } else if (section === "services") {
      const ref = sectionRefs.services;
      if (ref?.current) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (section === "manifesto") {
      const ref = sectionRefs.manifesto;
      if (ref?.current) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (section === "resources") {
      const ref = sectionRefs.resources;
      if (ref?.current) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (section === "how-it-works") {
      const ref = sectionRefs.howItWorks;
      if (ref?.current) {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleCTAClick = () => {
    setModalState({
      isOpen: true,
      title: "Get Started with Intigly",
      description: "Tell us about your project and we'll get back to you within 24 hours.",
    });
  };

  const handleButtonClick = (buttonName: string) => {
    const modalConfig = {
      "cta-primary": {
        title: "Book Your Consultation",
        description: "Let's discuss how we can help bring your vision to life with design integrity.",
      },
      "view-works": {
        title: "View Our Portfolio",
        description: "Explore our collection of projects and see how we've helped clients achieve their goals.",
      },
      "start-now": {
        title: "Start Your Project Today",
        description: "Ready to begin? Share your project details and we'll create a custom plan for you.",
      },
      "learn-more": {
        title: "Learn More About Intigly",
        description: "Discover our process, values, and what makes us different.",
      },
      "generic-button": {
        title: "Let's Connect",
        description: "Interested in working together? Fill out the form below and we'll be in touch.",
      },
    };

    const config = modalConfig[buttonName as keyof typeof modalConfig] || modalConfig["generic-button"];
    setModalState({
      isOpen: true,
      ...config,
    });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  useEffect(() => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <HeroBackground />
        </div>
        
        <div className="absolute top-0 left-0 right-0 z-10 w-full">
          <InteractiveHeader 
            onNavigate={handleNavigation}
            onCTAClick={handleCTAClick}
          />
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center z-[5]">
          <div className="flex items-center justify-between w-full max-w-[1300px] px-[70px] max-md:px-[20px] max-md:flex-col max-md:gap-[40px]">
            <h1 className="font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#f9f6f2] text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.1] tracking-tight animate-fade-in">
              Where design
            </h1>
            
            <div className="w-[61px] h-[56px] shrink-0 max-md:w-[40px] max-md:h-[37px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 61 56.3446">
                <g id="Frame 2147223770">
                  <path d={asteriskPath} fill="var(--fill-0, #F9F6F2)" id="Vector" />
                </g>
              </svg>
            </div>
            
            <h1 className="font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#f9f6f2] text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.1] tracking-tight animate-fade-in">
              Meets integrity
            </h1>
          </div>
        </div>
      </div>
      
      <div className="relative bg-white w-full">
        <InteractiveContent 
          sectionRefs={sectionRefs}
          onButtonClick={handleButtonClick}
        />
      </div>

      <button
        onClick={() => router.push("/admin")}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#151415] hover:bg-[#f26522] rounded-full shadow-lg 
          flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-90
          hover:shadow-[0_10px_30px_rgba(242,101,34,0.4)] group"
        title="Admin Panel"
      >
        <svg 
          className="w-6 h-6 text-white transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" 
          />
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
          />
        </svg>
      </button>

      <CTAModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        description={modalState.description}
      />
    </div>
  );
}
