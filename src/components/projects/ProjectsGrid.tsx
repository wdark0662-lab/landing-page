"use client";

import { ProjectCard, ProjectData } from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import type { FilterType } from "./ProjectFilter";
import { useProjects } from "@/context/ProjectsContext";

interface ProjectsGridProps {
  activeFilter: FilterType;
  onProjectClick?: (name: string) => void;
}

// Dynamic Projects Grid component
export function ProjectsGrid({ activeFilter, onProjectClick }: ProjectsGridProps) {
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
      className="content-stretch flex flex-col gap-[48px] max-md:gap-[24px] items-start relative shrink-0 w-[1440px] transition-all duration-300"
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

interface ProjectsSectionProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onProjectClick?: (name: string) => void;
}

// Projects section with filter and grid
export function ProjectsSection({ activeFilter, onFilterChange, onProjectClick }: ProjectsSectionProps) {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
      <ProjectFilter activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <ProjectsGrid activeFilter={activeFilter} onProjectClick={onProjectClick} />
    </div>
  );
}

export type { FilterType };
export default ProjectsGrid;
