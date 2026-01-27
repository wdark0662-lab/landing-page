import { useState, useEffect, RefObject } from "react";
import { svgPaths } from "@/components/icons";

// Logo group components
function LogoGroup1() {
  return (
    <div className="col-1 h-[32.855px] ml-[33.3%] mt-0 relative row-1 w-[74.703px]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.7027 32.8553">
        <g id="Group">
          <path d={svgPaths.p23507170} fill="var(--fill-0, #F26522)" id="Vector" />
          <path d={svgPaths.p1ecf0900} fill="var(--fill-0, #F26522)" id="Vector_2" />
          <path d={svgPaths.p161b48d2} fill="var(--fill-0, #F26522)" id="Vector_3" />
          <path d={svgPaths.p15e71b80} fill="var(--fill-0, #F26522)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function LogoGroup2() {
  return (
    <div className="col-1 h-[18.996px] ml-0 mt-[11.43%] relative row-1 w-[30.283px]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2831 18.9955">
        <g id="Group">
          <path d={svgPaths.p39950f80} fill="var(--fill-0, #F26522)" id="Vector" />
          <path d={svgPaths.pdae3900} fill="var(--fill-0, #F26522)" id="Vector_2" />
          <path d={svgPaths.p1146c600} fill="var(--fill-0, #F26522)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function LogoGroup() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] ml-0 mt-0 relative row-1" data-name="Group">
      <LogoGroup1 />
      <LogoGroup2 />
    </div>
  );
}

// Logo component
export function Logo() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0" data-name="Layer 15">
      <LogoGroup />
    </div>
  );
}

// Navigation links component
function NavLinks({ variant = "dark" }: { variant?: "light" | "dark" }) {
  const textColor = variant === "light" ? "text-[#151415]" : "text-[#f9f6f2]";
  
  return (
    <div className={`content-stretch flex font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[16px] items-center leading-[normal] not-italic relative shrink-0 text-[16px] ${textColor}`}>
      <p className="css-ew64yg relative shrink-0">Projects</p>
      <p className="css-ew64yg relative shrink-0">Services</p>
      <p className="css-ew64yg relative shrink-0">Manifesto</p>
      <p className="css-ew64yg relative shrink-0">Resources</p>
      <p className="css-ew64yg relative shrink-0">How it works</p>
    </div>
  );
}

// CTA Button component
function CTAButton() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#ec9169] items-start overflow-clip px-[24px] py-[12px] relative rounded-[12px] shrink-0 to-[#ce4d14] via-[#f26522] via-[47.596%]" data-name="Button">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#f9f6f2] text-[16px]">Try intigly</p>
    </div>
  );
}

// Button wrapper with glass effect
function CTAButtonWrapper() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col items-start p-[6px] relative rounded-[18px] shrink-0">
      <CTAButton />
    </div>
  );
}

interface HeaderProps {
  variant?: "light" | "dark";
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  isScrolled?: boolean; // Allow external control of scroll state
}

// Main Header component with scroll-based background
export function Header({ variant = "dark", scrollContainerRef, isScrolled: externalIsScrolled }: HeaderProps) {
  const [internalIsScrolled, setInternalIsScrolled] = useState(false);
  
  // Use external scroll state if provided, otherwise use internal
  const isScrolled = externalIsScrolled !== undefined ? externalIsScrolled : internalIsScrolled;

  useEffect(() => {
    // Skip internal scroll handling if external state is provided
    if (externalIsScrolled !== undefined) return;

    const handleScroll = () => {
      if (scrollContainerRef?.current) {
        // Use custom scroll container
        setInternalIsScrolled(scrollContainerRef.current.scrollTop > 10);
      } else {
        // Use window scroll
        setInternalIsScrolled(window.scrollY > 10);
      }
    };

    const scrollTarget = scrollContainerRef?.current || window;
    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => scrollTarget.removeEventListener("scroll", handleScroll);
  }, [scrollContainerRef, externalIsScrolled]);

  return (
    <div 
      className={`
        content-stretch flex items-center justify-between left-0 right-0 
        px-[70px] max-md:px-[20px] py-[12px] w-full fixed padding-top-[40px] z-[100]
        transition-all duration-300 ease-in-out
      `}
      style={{
        backgroundColor: isScrolled ? "rgba(220, 220, 220, 0.8)" : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(20px)" : "none",
        boxShadow: isScrolled ? "0 2px 20px rgba(0, 0, 0, 0.1)" : "none"
      }}
    >
      <Logo />
      <NavLinks variant={isScrolled ? "light" : variant} />
      <CTAButtonWrapper />
    </div>
  );
}

export default Header;
