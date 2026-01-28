"use client";

import { useState, useEffect } from "react";
import { svgPaths } from "@/components/icons";
import imgImage269 from "../assets/image 2-1.png";
import imgImage357 from "../assets/image 2-2.png";
import imgImage214 from "../assets/image 2-3.png";
import imgImage358 from "../assets/image 2-4.png";
import imgImage359 from "../assets/image 2-5.png";
import imgImage360 from "../assets/image 2-6.png";
import imgImage129 from "../assets/footer-cta-background.png";
import { useProjects } from "../context/ProjectsContext";

// Filter type definition
export type FilterType = "All" | "Design" | "Production" | "Writing & Strategy" | "Development";

// Project data structure
interface ProjectData {
  id?: string;
  name: string;
  image: string;
  tags: string[];
  category: FilterType[];
}

function Group1() {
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

function Group2() {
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

function Group() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] ml-0 mt-0 relative row-1" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Layer() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0" data-name="Layer 15">
      <Group />
    </div>
  );
}

function Frame() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Change background when scrolling past 20px
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="content-stretch flex font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[16px] items-center leading-[normal] not-italic relative shrink-0 text-[#151415] text-[16px] color-white" style={{color: isScrolled ? "black" : "black"}}>
      <p className="css-ew64yg relative shrink-0">Projects</p>
      <p className="css-ew64yg relative shrink-0">Services</p>
      <p className="css-ew64yg relative shrink-0">Manifesto</p>
      <p className="css-ew64yg relative shrink-0">Resources</p>
      <p className="css-ew64yg relative shrink-0">How it works</p>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#ec9169] items-start overflow-clip px-[24px] py-[12px] relative rounded-[12px] shrink-0 to-[#ce4d14] via-[#f26522] via-[47.596%]" data-name="Button">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#f9f6f2] text-[16px]">Try intigly</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[rgba(0,0,0,0.1)] content-stretch flex flex-col items-start p-[6px] relative rounded-[18px] shrink-0">
      <Button />
    </div>
  );
}

function Frame77() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Change background when scrolling past 20px
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className="content-stretch flex items-center justify-between left-0 right-0 px-[70px] max-md:px-[20px] py-[12px] w-full fixed top-0 z-[100] transition-all duration-300 ease-in-out" 
      style={{
        backgroundColor: isScrolled ? "rgba(220, 220, 220, 0.8)" : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(20px)" : "none",
        boxShadow: isScrolled ? "0 2px 20px rgba(0, 0, 0, 0.1)" : "none",
        color: isScrolled ? "black" : "black",
      }}
    >
      <Layer />
      <Frame />
      <Frame25 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center leading-[normal] not-italic relative shrink-0 text-[#151415] text-center">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] relative shrink-0 text-[38px]">A Spectrum of Creative Work</p>
      <p className="css-4hzbpn font-['Atkinson_Hyperlegible_Next_VF:Regular_Italic',sans-serif] min-w-full relative shrink-0 text-[18px] w-[min-content]">Projects shaped by clarity, craft, and intent.</p>
    </div>
  );
}

// Divider component for filter bar
function FilterDivider() {
  return (
    <div className="h-[28px] relative shrink-0 w-0">
      <div className="absolute inset-[-1.79%_-0.5px]" style={{ "--stroke-0": "rgba(232, 232, 232, 1)" } as React.CSSProperties}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 29">
          <path d="M0.5 0.5V28.5" id="Vector 1" stroke="var(--stroke-0, #E8E8E8)" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function Frame37({ activeFilter, onFilterChange }: { activeFilter: FilterType; onFilterChange: (filter: FilterType) => void }) {
  const filters: FilterType[] = ["All", "Design", "Production", "Writing & Strategy", "Development"];
  
  return (
    <div className="bg-white content-center flex flex-wrap gap-[16px] h-[43px] items-center justify-center px-[24px] py-[12px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[12px]" />
      {filters.map((filter, index) => (
        <div key={filter} className="contents">
          <p 
            className={`css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] cursor-pointer transition-colors duration-300 hover:text-[#f26522] ${
              activeFilter === filter ? 'text-[#f26522]' : 'text-[#7d7b79]'
            }`}
            onClick={() => onFilterChange(filter)}
          >
            {filter}
          </p>
          {index < filters.length - 1 && <FilterDivider />}
        </div>
      ))}
    </div>
  );
}

function Frame38({ activeFilter, onFilterChange }: { activeFilter: FilterType; onFilterChange: (filter: FilterType) => void }) {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[14px]">Filter by:</p>
      <Frame37 activeFilter={activeFilter} onFilterChange={onFilterChange} />
    </div>
  );
}

// Tag component for project cards
function ProjectTag({ label }: { label: string }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)] cursor-pointer transition-all duration-300 hover:from-[rgba(242,101,34,0.1)] hover:to-[rgba(242,101,34,0.05)] hover:scale-105">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">{label}</p>
      </div>
    </div>
  );
}

// Dynamic Project Card component
function ProjectCard({ project, index, onProjectClick }: { project: ProjectData; index: number; onProjectClick?: (name: string) => void }) {
  return (
    <div 
      className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative opacity-0 animate-[projectCardEntry_0.6s_ease_forwards]"
      style={{ animationDelay: `${index * 0.1}s` }}
      data-project={project.name}
      onClick={() => onProjectClick?.(project.name)}
    >
      {/* Image Container - Responsive with aspect ratio */}
      <div className="bg-white aspect-[626/434] relative rounded-[24px] shrink-0 w-full cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] hover:border-[#f26522]/30 overflow-hidden">
        <img 
          alt={project.name} 
          className="absolute inset-0 w-full h-full object-cover pointer-events-auto transition-transform duration-500 hover:scale-105" 
          src={project.image} 
        />
        <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
      </div>
      
      {/* Title and Tags */}
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center size-full flex-wrap gap-2">
          <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full flex-wrap gap-2">
            <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px] max-md:text-[18px] cursor-pointer transition-colors duration-300 hover:text-[#f26522]">{project.name}</p>
            <div className="content-stretch flex gap-[16px] max-md:gap-[8px] items-center relative shrink-0 flex-wrap">
              {project.tags.map((tag) => (
                <ProjectTag key={tag} label={tag} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dynamic Projects Grid component
function DynamicProjectsGrid({ activeFilter, onProjectClick }: { activeFilter: FilterType; onProjectClick?: (name: string) => void }) {
  const { projects } = useProjects();
  
  // Filter projects based on active filter
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category.includes(activeFilter));

  // Group projects into rows of 2
  const rows: ProjectData[][] = [];
  for (let i = 0; i < filteredProjects.length; i += 2) {
    rows.push(filteredProjects.slice(i, i + 2));
  }

  return (
    <div 
      key={`grid-${activeFilter}`} 
      className="content-stretch flex flex-col gap-[48px] max-md:gap-[24px] items-start relative shrink-0 w-full transition-all duration-300"
    >
      {rows.map((row, rowIndex) => (
        <div 
          key={`row-${rowIndex}-${activeFilter}`} 
          className="content-stretch flex gap-[48px] max-md:gap-[24px] max-md:flex-col items-center relative shrink-0 w-full"
        >
          {row.map((project, projectIndex) => (
            <ProjectCard 
              key={`${project.name}-${activeFilter}`} 
              project={project} 
              index={rowIndex * 2 + projectIndex}
              onProjectClick={onProjectClick}
            />
          ))}
          {/* Add placeholder if odd number of items in last row - hidden on mobile */}
          {row.length === 1 && (
            <div className="flex-[1_0_0] min-h-px min-w-px relative max-md:hidden" />
          )}
        </div>
      ))}
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full cursor-pointer">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[434px] left-[calc(50%+0.32px)] top-0 translate-x-[-50%] w-[626.866px] max-w-[626px]" data-name="image 269">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-auto size-full" src={imgImage269.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Website Development</p>
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Rebranding</p>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame1 />
      <Frame43 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">BigCity Promotions</p>
          <Frame44 />
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="BigCity Promotions">
      <Frame40 />
      <Frame45 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute left-0 size-[626px] top-[-136px] max-w-[626px]" data-name="image 357">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage357.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Product Design</p>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Brand Identity</p>
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame2 />
      <Frame53 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">B Delivery</p>
          <Frame50 />
        </div>
      </div>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="B Delivery">
      <Frame41 />
      <Frame46 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-row="row1">
      <Frame48 />
      <Frame47 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[805.453px] left-1/2 top-[-265px] translate-x-[-50%] w-[626px] max-w-[626px]" data-name="image 214">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage214.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Video Production</p>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Brand Films</p>
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame3 />
      <Frame59 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">Frame Collective</p>
          <Frame58 />
        </div>
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="Frame Collective">
      <Frame42 />
      <Frame57 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[782.5px] left-0 top-[-154px] w-[626px] max-w-[626px]" data-name="image 358">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage358.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Social Media Design</p>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Campaign Creative</p>
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame4 />
      <Frame64 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">Pulse Media</p>
          <Frame63 />
        </div>
      </div>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="Pulse Media">
      <Frame61 />
      <Frame62 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-row="row2">
      <Frame56 />
      <Frame60 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[939px] left-0 top-[-252.5px] w-[626px] max-w-[626px]" data-name="image 359">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage359.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Motion Design</p>
      </div>
    </div>
  );
}

function Frame70() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Animation</p>
      </div>
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame5 />
      <Frame70 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">Flux Motion</p>
          <Frame69 />
        </div>
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="Flux Motion">
      <Frame67 />
      <Frame68 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="bg-white h-[434px] relative rounded-[24px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[782.5px] left-0 top-[-129px] w-[626px] max-w-[626px]" data-name="image 360">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage360.src} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Web Design</p>
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">Website Development</p>
      </div>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame6 />
      <Frame75 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-0 relative w-full">
          <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px]">Atlas Digital</p>
          <Frame74 />
        </div>
      </div>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px relative" data-project="Atlas Digital">
      <Frame72 />
      <Frame73 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex gap-[48px] items-center relative shrink-0 w-full" data-row="row3">
      <Frame66 />
      <Frame71 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
      <Frame49 />
      <Frame55 />
      <Frame65 />
    </div>
  );
}

function Frame52({ activeFilter, onFilterChange, onProjectClick }: { activeFilter: FilterType; onFilterChange: (filter: FilterType) => void; onProjectClick?: (name: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
      <Frame38 activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <DynamicProjectsGrid activeFilter={activeFilter} onProjectClick={onProjectClick} />
    </div>
  );
}

function Frame54({ activeFilter, onFilterChange, onProjectClick }: { activeFilter: FilterType; onFilterChange: (filter: FilterType) => void; onProjectClick?: (name: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[60px] max-md:gap-[30px] items-center pt-[247px] pb-[60px] w-full max-w-[1440px] mx-auto px-[70px] max-md:px-[20px]">
      <Frame39 />
      <Frame52 activeFilter={activeFilter} onFilterChange={onFilterChange} onProjectClick={onProjectClick} />
    </div>
  );
}

function Group4() {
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

function Group5() {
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

function Group3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] ml-0 mt-0 relative row-1" data-name="Group">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Layer1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0" data-name="Layer 15">
      <Group3 />
    </div>
  );
}

function Group6() {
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

function Frame9() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Group6 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative rounded-[37px] shrink-0 size-[48px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame9 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
    </div>
  );
}

function Frame13() {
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

function Frame11() {
  return (
    <div className="relative rounded-[37px] shrink-0 size-[48px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
    </div>
  );
}

function Group7() {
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

function Frame15() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[24px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Group7 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative rounded-[37px] shrink-0 size-[48px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame15 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
    </div>
  );
}

function Frame18() {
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

function Frame17() {
  return (
    <div className="relative rounded-[37px] shrink-0 size-[48px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame18 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[37px]" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame10 />
      <Frame11 />
      <Frame14 />
      <Frame17 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0">
      <Layer1 />
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Regular_Italic',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[18px]">Where Design meets Integrity</p>
      <Frame12 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Main links</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame26 />
    </div>
  );
}

function Frame29() {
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

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <Frame19 />
      <Frame29 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Contact info</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame27 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[8px] items-start leading-[normal] not-italic relative shrink-0 text-[#7d7b79] text-[16px]">
      <p className="css-ew64yg relative shrink-0">contact@intigly.com</p>
      <p className="css-ew64yg relative shrink-0">+91 9868092898</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <Frame20 />
      <Frame30 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[18px]">Location</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame28 />
    </div>
  );
}

function Frame31() {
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

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <Frame21 />
      <Frame31 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[128px] items-start relative shrink-0">
      <Frame22 />
      <Frame23 />
      <Frame24 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame16 />
      <Frame33 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-white relative rounded-[32px] w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[60px] py-[80px] relative w-full">
          <Frame32 />
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 p-[20px] max-md:p-[10px] top-[151.54px] w-full ">
      <div className="flex items-center justify-center relative shrink-0 w-full">
        <div className="flex-none rotate-[180deg] w-full">
          <Frame34 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex font-['Roboto_Flex:Regular',sans-serif] font-normal gap-[24px] items-center leading-[normal] not-italic relative text-[16px] text-white">
      <p className="css-ew64yg relative shrink-0" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Privacy policy
      </p>
      <p className="css-ew64yg relative shrink-0" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Terms of use
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start relative w-[288px]">
      <p className="css-4hzbpn font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-full" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`@ 2025 Intigly. All rights reserved `}</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute bottom-[418.6px] content-stretch flex items-center justify-between left-0 px-[80px] max-md:px-[20px] py-[40px] max-md:py-[20px] w-full ">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <Frame8 />
        </div>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Frame76() {
  return (
    <div className="bg-white h-[518px] overflow-clip relative w-full ">
      <div className="absolute bottom-[-2418.29px] h-[3076.288px] left-[-1px] w-[120%]" data-name="image 129">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage129.src} />
      </div>
      <Frame35 />
      <Frame36 />
    </div>
  );
}

// Props interface for OurWorks component
interface OurWorksProps {
  activeFilter?: FilterType;
  onFilterChange?: (filter: FilterType) => void;
  onProjectClick?: (name: string) => void;
}

export default function OurWorks({ activeFilter = "All", onFilterChange, onProjectClick }: OurWorksProps) {
  // Internal filter change handler
  const handleFilterChange = (filter: FilterType) => {
    if (onFilterChange) {
      onFilterChange(filter);
    }
  };

  return (
    <div className="bg-[#f9f6f2] flex flex-col w-full min-h-screen" data-name="Our works">
      <Frame77 />
      <Frame54 activeFilter={activeFilter} onFilterChange={handleFilterChange} onProjectClick={onProjectClick} />
      <div className="flex h-[518px] items-center justify-center w-full mt-auto">
        <div className="flex-none rotate-[180deg] w-full">
          <Frame76 />
        </div>
      </div>
      
      {/* Animation keyframes for project cards */}
      <style>{`
        @keyframes projectCardEntry {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}