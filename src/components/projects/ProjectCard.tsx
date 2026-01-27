// Tag component for project cards
interface ProjectTagProps {
  label: string;
}

export function ProjectTag({ label }: ProjectTagProps) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)] cursor-pointer transition-all duration-300 hover:from-[rgba(242,101,34,0.1)] hover:to-[rgba(242,101,34,0.05)] hover:scale-105">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px]">
        <p className="css-ew64yg leading-[normal]">{label}</p>
      </div>
    </div>
  );
}

// Project data structure
export interface ProjectData {
  id?: string;
  name: string;
  image: string;
  tags: string[];
  category: string[];
  createdAt?: number;
  updatedAt?: number;
}

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  onProjectClick?: (name: string) => void;
}

// Project card component
export function ProjectCard({ project, index, onProjectClick }: ProjectCardProps) {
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
            <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px] max-md:text-[18px] cursor-pointer transition-colors duration-300 hover:text-[#f26522]">
              {project.name}
            </p>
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

export default ProjectCard;
