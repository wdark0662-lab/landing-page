"use client";

import { useState, useRef, useEffect } from "react";
import { ProjectHero, ProjectSlides, RelatedWorks } from "@/components/projects";
import { Header } from "@/components/layout";
import { svgPaths } from "@/components/icons";
import imgImage129 from "@/assets/footer-cta-background.png";

interface BigCityPromotionsPageProps {
  onBackToWorks?: () => void;
  onBackToHome?: () => void;
  onRelatedProjectClick?: (projectName: string) => void;
}

export function BigCityPromotionsPage({ 
  onBackToWorks, 
  onBackToHome,
  onRelatedProjectClick,
}: BigCityPromotionsPageProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isRelatedWorksVisible, setIsRelatedWorksVisible] = useState(false);
  const relatedWorksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
        const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
        setScrollProgress(progress);
        
        // Calculate current slide based on scroll position
        const slideHeight = 810; // Each slide is 810px
        const slide = Math.floor(scrollTop / slideHeight);
        setCurrentSlide(slide);

        // Check if Related Works section is in view
        if (relatedWorksRef.current) {
          const rect = relatedWorksRef.current.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.8) {
            setIsRelatedWorksVisible(true);
          }
        }
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToSlide = (slideIndex: number) => {
    if (scrollContainerRef.current) {
      const slideHeight = 810;
      scrollContainerRef.current.scrollTo({ 
        top: slideIndex * slideHeight, 
        behavior: 'smooth' 
      });
    }
  };

  // Footer Components (from ourWorks-39-197.tsx)
  function FooterGroup4() {
    return (
      <div className="col-1 h-[32.855px] ml-[33.3%] mt-0 relative row-1 w-[74.703px]" data-name="Group">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.7027 32.8553">
          <g id="Group">
            <path d={svgPaths.p23507170} fill="var(--fill-0, #F26522)" id="Vector" />
            <path d={svgPaths.p1ecf0900} fill="var(--fill-0, #F26522)" id="Vector_2" />
            <path d={svgPaths.p161b48d2} fill="var(--fill-0, #F26522)" id="Vector_3" />
            <path d={svgPaths.pcd79100} fill="var(--fill-0, #F26522)" id="Vector_4" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterGroup5() {
    return (
      <div className="col-1 h-[18.995px] ml-0 mt-[11.43%] relative row-1 w-[30.283px]" data-name="Group">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2831 18.9954">
          <g id="Group">
            <path d={svgPaths.p39950f80} fill="var(--fill-0, #F26522)" id="Vector" />
            <path d={svgPaths.pdae3900} fill="var(--fill-0, #F26522)" id="Vector_2" />
            <path d={svgPaths.p1146c600} fill="var(--fill-0, #F26522)" id="Vector_3" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterGroup3() {
    return (
      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] ml-0 mt-0 relative row-1" data-name="Group">
        <FooterGroup4 />
        <FooterGroup5 />
      </div>
    );
  }

  function FooterLayer1() {
    return (
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0" data-name="Layer 15">
        <FooterGroup3 />
      </div>
    );
  }

  function FooterGroup6() {
    return (
      <div className="absolute inset-[12.5%_11.66%_11.77%_12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.2019 18.1744">
          <g id="Group 1707483664">
            <path d={svgPaths.pf473900} fill="var(--fill-0, #151415)" id="Vector" />
            <path d={svgPaths.p5538000} fill="var(--fill-0, #151415)" id="Vector_2" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterFrame9() {
    return (
      <div className="absolute left-1/2 overflow-clip size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <FooterGroup6 />
      </div>
    );
  }

  function FooterFrame10() {
    return (
      <div className="relative rounded-[37px] shrink-0 size-[48px]">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <FooterFrame9 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
      </div>
    );
  }

  function FooterFrame13() {
    return (
      <div className="absolute left-1/2 size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="Frame 1707483705">
            <path d={svgPaths.p30487280} fill="var(--fill-0, #151415)" id="Vector" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterFrame11() {
    return (
      <div className="relative rounded-[37px] shrink-0 size-[48px]">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <FooterFrame13 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
      </div>
    );
  }

  function FooterGroup7() {
    return (
      <div className="absolute inset-[12.5%_12.47%_12.35%_12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.008 18.036">
          <g id="Group 1707483665">
            <path d={svgPaths.p373b900} fill="var(--fill-0, #151415)" id="Vector" />
            <path d={svgPaths.p397e8c00} fill="var(--fill-0, #151415)" id="Vector_2" />
            <path d={svgPaths.p2e33e300} fill="var(--fill-0, #151415)" id="Vector_3" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterFrame15() {
    return (
      <div className="absolute left-1/2 overflow-clip size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <FooterGroup7 />
      </div>
    );
  }

  function FooterFrame14() {
    return (
      <div className="relative rounded-[37px] shrink-0 size-[48px]">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <FooterFrame15 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
      </div>
    );
  }

  function FooterFrame18() {
    return (
      <div className="absolute left-1/2 size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="Frame 1707483705">
            <path clipRule="evenodd" d={svgPaths.p33250c00} fill="var(--fill-0, #151415)" fillRule="evenodd" id="Vector" />
          </g>
        </svg>
      </div>
    );
  }

  function FooterFrame17() {
    return (
      <div className="relative rounded-[37px] shrink-0 size-[48px]">
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <FooterFrame18 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
      </div>
    );
  }

  function FooterFrame12() {
    return (
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
        <FooterFrame10 />
        <FooterFrame11 />
        <FooterFrame14 />
        <FooterFrame17 />
      </div>
    );
  }

  function FooterFrame16() {
    return (
      <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0">
        <FooterLayer1 />
        <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Regular_Italic',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[18px]">Where Design meets Integrity</p>
        <FooterFrame12 />
      </div>
    );
  }

  function FooterFrame26() {
    return (
      <div className="content-stretch flex items-center justify-center relative shrink-0">
        <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Main links</p>
      </div>
    );
  }

  function FooterFrame19() {
    return (
      <div className="content-stretch flex flex-col items-start relative shrink-0">
        <FooterFrame26 />
      </div>
    );
  }

  function FooterFrame29() {
    return (
      <div className="content-stretch flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[8px] items-start leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[16px]">
        <p className="css-ew64yg relative shrink-0">Projects</p>
        <p className="css-ew64yg relative shrink-0">Services</p>
        <p className="css-ew64yg relative shrink-0">Manifesto</p>
        <p className="css-ew64yg relative shrink-0">Resources</p>
        <p className="css-ew64yg relative shrink-0">How it works</p>
      </div>
    );
  }

  function FooterFrame22() {
    return (
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
        <FooterFrame19 />
        <FooterFrame29 />
      </div>
    );
  }

  function FooterFrame27() {
    return (
      <div className="content-stretch flex items-center justify-center relative shrink-0">
        <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Contact info</p>
      </div>
    );
  }

  function FooterFrame20() {
    return (
      <div className="content-stretch flex flex-col items-start relative shrink-0">
        <FooterFrame27 />
      </div>
    );
  }

  function FooterFrame30() {
    return (
      <div className="content-stretch flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[8px] items-start leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[16px]">
        <p className="css-ew64yg relative shrink-0">contact@intigly.com</p>
        <p className="css-ew64yg relative shrink-0">+91 9868092898</p>
      </div>
    );
  }

  function FooterFrame23() {
    return (
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
        <FooterFrame20 />
        <FooterFrame30 />
      </div>
    );
  }

  function FooterFrame28() {
    return (
      <div className="content-stretch flex items-center justify-center relative shrink-0">
        <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Location</p>
      </div>
    );
  }

  function FooterFrame21() {
    return (
      <div className="content-stretch flex flex-col items-start relative shrink-0">
        <FooterFrame28 />
      </div>
    );
  }

  function FooterFrame31() {
    return (
      <div className="content-stretch flex flex-col items-start relative shrink-0">
        <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[16px]">
          123 Hsr Layout
          <br aria-hidden="true" />
          Bengaluru
        </p>
      </div>
    );
  }

  function FooterFrame24() {
    return (
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
        <FooterFrame21 />
        <FooterFrame31 />
      </div>
    );
  }

  function FooterFrame33() {
    return (
      <div className="content-stretch flex gap-[128px] max-md:gap-[32px] items-start relative shrink-0 flex-wrap">
        <FooterFrame22 />
        <FooterFrame23 />
        <FooterFrame24 />
      </div>
    );
  }

  function FooterFrame32() {
    return (
      <div className="content-stretch flex items-start justify-between relative shrink-0 w-full flex-wrap gap-[32px] max-md:flex-col">
        <FooterFrame16 />
        <FooterFrame33 />
      </div>
    );
  }

  function FooterFrame34() {
    return (
      <div className="bg-white relative rounded-[32px] w-full">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-start px-[60px] max-md:px-[20px] py-[80px] max-md:py-[40px] relative w-full">
            <FooterFrame32 />
          </div>
        </div>
      </div>
    );
  }

  function FooterFrame35() {
    return (
      <div className="absolute content-stretch flex flex-col items-start left-0 p-[20px] max-md:p-[10px] top-[151.54px] w-full">
        <div className="flex items-center justify-center relative shrink-0 w-full">
          <div className="flex-none rotate-[180deg] w-full">
            <FooterFrame34 />
          </div>
        </div>
      </div>
    );
  }

  function FooterFrame8() {
    return (
      <div className="content-stretch flex font-['Roboto_Flex:Regular',sans-serif] font-normal gap-[24px] items-center leading-[normal] not-italic relative text-[16px] text-white max-md:gap-[12px]">
        <p className="css-ew64yg relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
          Privacy policy
        </p>
        <p className="css-ew64yg relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
          Terms of use
        </p>
      </div>
    );
  }

  function FooterFrame7() {
    return (
      <div className="content-stretch flex flex-col items-start relative w-[288px] max-md:w-full">
        <p className="css-4hzbpn font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-full" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`@ 2025 Intigly. All rights reserved `}</p>
      </div>
    );
  }

  function FooterFrame36() {
    return (
      <div className="absolute bottom-[418.6px] content-stretch flex items-center justify-between left-0 px-[80px] max-md:px-[20px] py-[40px] max-md:py-[20px] w-full flex-wrap gap-[16px]">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-[180deg]">
            <FooterFrame8 />
          </div>
        </div>
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-[180deg]">
            <FooterFrame7 />
          </div>
        </div>
      </div>
    );
  }

  function FooterFrame76() {
    return (
      <div className="bg-white h-[518px] overflow-clip relative w-full">
        <div className="absolute bottom-[-2418.29px] h-[3076.288px] left-[-1px] w-[120%]" data-name="image 129">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage129.src} />
        </div>
        <FooterFrame35 />
        <FooterFrame36 />
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden flex justify-center">
      {/* Main Content Wrapper - responsive with max-width */}
      <div className="w-full relative">
        {/* Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="relative w-full h-screen overflow-y-auto overflow-x-hidden scroll-smooth"
          style={{ scrollbarWidth: 'thin', scrollbarColor: '#f26522 #e8e8e8' }}
        >
          {/* Header - Transparent, positioned at top, centered with same margins as works page */}
          <div 
            className="absolute top-0 left-0 right-0 w-full z-50"
            onClick={(e) => {
              const target = e.target as HTMLElement;
              const text = target.textContent?.trim();
              
              // Navigation clicks
              if (text === "Projects") {
                if (onBackToWorks) onBackToWorks();
              } else if (text === "Services" || text === "Manifesto" || 
                         text === "Resources" || text === "How it works") {
                if (onBackToHome) onBackToHome();
              } else if (text === "Try intigly") {
                console.log("Try intigly clicked");
              }
            }}
          >
            <div 
              className="
                w-full mx-auto
                [&_p]:cursor-pointer
                [&_p]:transition-all
                [&_p]:duration-300
                [&_p:hover]:text-[#f26522]
                [&_p:hover]:scale-105
                [&_[data-name='Button']]:cursor-pointer
                [&_[data-name='Button']]:transition-all
                [&_[data-name='Button']]:duration-300
                [&_[data-name='Button']:hover]:scale-105
                [&_[data-name='Button']:hover]:shadow-[0_10px_25px_rgba(242,101,34,0.4)]
                [&_[data-name='Button']:active]:scale-[0.98]
              "
            >
              <div className="relative">
                <Header variant="dark" scrollContainerRef={scrollContainerRef} />
                
                {/* Back to Works Button - Positioned ~150px from top of page */}
                {onBackToWorks && (
                  <button
                    onClick={onBackToWorks}
                    className="fixed top-[120px] left-[70px] xl:left-[calc(50vw-650px)] z-50 bg-white hover:bg-[#f26522] text-[#f26522] hover:text-white 
            px-6 py-3 rounded-full shadow-lg border border-[#e8e8e8] hover:border-[#f26522]
            transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_25px_rgba(242,101,34,0.3)] 
            group animate-[slideInFromLeft_0.5s_ease_forwards]
            max-xl:left-[20px] max-xl:top-[100px] max-xl:px-4 max-xl:py-2"
                  >
                    <div className="flex items-center gap-2">
                      <svg 
                        className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      <span className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[14px] max-md:text-[12px]">
                        Back to Works
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cover Slide - Responsive width with aspect ratio */}
          <div className="w-full relative overflow-hidden">
            <ProjectHero />
          </div>

          {/* Project Slides - Responsive width */}
          <div className="w-full">
            <ProjectSlides />
          </div>

          {/* Related Works Section */}
          <div 
            ref={relatedWorksRef}
            className={`
              w-full px-[70px] py-[80px] bg-white max-md:px-[20px] max-md:py-[40px]
              transition-all duration-1000 ease-out
              ${isRelatedWorksVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
            `}
            onClick={(e) => {
              const target = e.target as HTMLElement;
              const text = target.textContent?.trim();
              
              // Handle related project clicks
              if (text === "Quantum Leap" && onRelatedProjectClick) {
                onRelatedProjectClick("Quantum Leap");
              } else if (text === "Echo Wave" && onRelatedProjectClick) {
                onRelatedProjectClick("Echo Wave");
              } else if (text === "Nebula Project" && onRelatedProjectClick) {
                onRelatedProjectClick("Nebula Project");
              } else if (text === "Aether Works" && onRelatedProjectClick) {
                onRelatedProjectClick("Aether Works");
              }
            }}
          >
            <div 
              className="
                /* Title animation */
                [&>p]:animate-[fadeInDown_0.8s_ease-out]
                
                /* Card animations - staggered */
                [&>div>div:nth-child(1)]:animate-[fadeInUp_0.6s_ease-out_0.1s_both]
                [&>div>div:nth-child(2)]:animate-[fadeInUp_0.6s_ease-out_0.2s_both]
                [&>div>div:nth-child(3)]:animate-[fadeInUp_0.6s_ease-out_0.3s_both]
                [&>div>div:nth-child(4)]:animate-[fadeInUp_0.6s_ease-out_0.4s_both]
                
                /* Card hover effects */
                [&_div[class*='flex-col'][class*='w-[313px]']]:cursor-pointer
                [&_div[class*='flex-col'][class*='w-[313px]']]:transition-all
                [&_div[class*='flex-col'][class*='w-[313px]']]:duration-500
                [&_div[class*='flex-col'][class*='w-[313px]']:hover]:scale-[1.03]
                [&_div[class*='flex-col'][class*='w-[313px]']:hover]:shadow-[0_20px_60px_rgba(0,0,0,0.15)]
                [&_div[class*='flex-col'][class*='w-[313px]']:hover]:-translate-y-2
                
                /* Image hover effects */
                [&_div[class*='rounded-[16px]']]:transition-all
                [&_div[class*='rounded-[16px]']]:duration-500
                [&_div[class*='rounded-[16px]']:hover]:shadow-[0_10px_30px_rgba(0,0,0,0.1)]
                
                /* Image brightness on hover */
                [&_img]:transition-all
                [&_img]:duration-500
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_img]:brightness-105
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_img]:scale-105
                
                /* Tag hover effects */
                [&_div[class*='rounded-[34px]']]:transition-all
                [&_div[class*='rounded-[34px]']]:duration-300
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_div[class*='rounded-[34px]']]:bg-[#f26522]
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_div[class*='rounded-[34px]']]:from-[#f26522]
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_div[class*='rounded-[34px]']]:to-[#f26522]
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_div[class*='rounded-[34px]']_p]:text-white
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_div[class*='rounded-[34px]']]:scale-105
                
                /* Project name hover effects */
                [&_p[class*='text-[14px]'][class*='font-']]:transition-colors
                [&_p[class*='text-[14px]'][class*='font-']]:duration-300
                [&_div[class*='flex-col'][class*='w-[313px]']:hover_p[class*='text-[14px]'][class*='font-']]:text-[#f26522]
              "
            >
              <RelatedWorks />
            </div>
          </div>

          {/* Footer Section */}
          <div 
            className="w-full relative mt-0
              [&_p[class*='text-[#7d7b79]']]:cursor-pointer
              [&_p[class*='text-[#7d7b79]']]:transition-colors
              [&_p[class*='text-[#7d7b79]']]:duration-300
              [&_p[class*='text-[#7d7b79]']:hover]:text-[#f26522]
              [&_div[class*='rounded-[37px]']]:cursor-pointer
              [&_div[class*='rounded-[37px]']]:transition-all
              [&_div[class*='rounded-[37px]']]:duration-300
              [&_div[class*='rounded-[37px]']:hover]:scale-110
              [&_div[class*='rounded-[37px]']:hover]:bg-[#f26522]/10"
            onClick={(e) => {
              const target = e.target as HTMLElement;
              const text = target.textContent?.trim();
              
              // Navigation clicks
              if (text === "Projects") {
                if (onBackToWorks) onBackToWorks();
              } else if (text === "Services" || text === "Manifesto" || 
                         text === "Resources" || text === "How it works") {
                if (onBackToHome) onBackToHome();
              } else if (text === "contact@intigly.com" || text === "+91 9868092898") {
                console.log("Contact info clicked:", text);
              } else if (text === "Privacy policy" || text === "Terms of use") {
                console.log("Legal link clicked:", text);
              }
            }}
          >
            <div className="flex h-[518px] items-center justify-center w-full">
              <div className="flex-none rotate-[180deg] w-full">
                <FooterFrame76 />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls - Fixed positioning relative to viewport */}
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-[#e8e8e8] z-40">
        <div 
          className="h-full bg-gradient-to-r from-[#f26522] to-[#ff8a50] transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scroll to Top Button */}
      {scrollProgress > 10 && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-[40px] right-[40px] z-50 
            bg-[#f26522] hover:bg-[#d94d10] text-white 
            p-4 rounded-full shadow-lg 
            transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_30px_rgba(242,101,34,0.4)]
            animate-[slideInFromBottom_0.3s_ease]"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="white">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 5l-6 6m6-6 6 6M12 5v14"
            />
          </svg>
        </button>
      )}

      {/* Slide Navigation Dots */}
      <div className="fixed right-[40px] top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
          <button
            key={index}
            onClick={() => scrollToSlide(index)}
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${currentSlide === index 
                ? 'bg-[#f26522] scale-150' 
                : 'bg-[#e8e8e8] hover:bg-[#f26522]/50 hover:scale-125'
              }
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Animations */}
      <style>{`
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
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(30px);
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.8;
          }
        }
        
        /* Custom scrollbar */
        div::-webkit-scrollbar {
          width: 8px;
        }
        
        div::-webkit-scrollbar-track {
          background: #e8e8e8;
        }
        
        div::-webkit-scrollbar-thumb {
          background: #f26522;
          border-radius: 4px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: #d94d10;
        }
      `}</style>
    </div>
  );
}