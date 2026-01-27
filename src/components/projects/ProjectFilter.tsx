// Filter type definition
export type FilterType = "All" | "Design" | "Production" | "Writing & Strategy" | "Development";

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

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

// Filter bar component
function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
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

interface ProjectFilterProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

// Project filter section with label
export function ProjectFilter({ activeFilter, onFilterChange }: ProjectFilterProps) {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0">
      <p className="css-ew64yg font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[14px]">
        Filter by:
      </p>
      <FilterBar activeFilter={activeFilter} onFilterChange={onFilterChange} />
    </div>
  );
}

export default ProjectFilter;
