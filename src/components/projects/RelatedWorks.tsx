import imgProject1Imported from "@/assets/image 462.png";
import imgProject2Imported from "@/assets/image 463.png";
import imgProject3Imported from "@/assets/image 464.png";
import imgProject4Imported from "@/assets/image 465.png";

const imgProject1 = imgProject1Imported.src;
const imgProject2 = imgProject2Imported.src;
const imgProject3 = imgProject3Imported.src;
const imgProject4 = imgProject4Imported.src;

// Project tag badge component
interface TagBadgeProps {
  label: string;
}

function TagBadge({ label }: TagBadgeProps) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(68,68,68,0.04)] items-center justify-center px-[12px] py-[4px] relative rounded-[34px] shrink-0 to-[rgba(31,31,31,0.04)]">
      <div className="css-g0mm18 flex flex-col font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#151415] text-[14px] max-md:text-[12px]">
        <p className="css-ew64yg leading-[normal]">{label}</p>
      </div>
    </div>
  );
}

// Project card component
interface ProjectCardProps {
  image: string;
  title: string;
  tag: string;
}

function ProjectCard({ image, title, tag }: ProjectCardProps) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 flex-1 min-w-[200px]">
      {/* Image */}
      <div className="bg-white aspect-[313/202] overflow-clip relative rounded-[16px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" src={image} />
      </div>
      {/* Title and tag */}
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[16px] max-md:gap-[8px] items-center pl-[12px] pr-0 py-0 relative w-full flex-wrap">
            <p className="css-4hzbpn flex-[1_0_0] font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[#151415] text-[14px]">{title}</p>
            <TagBadge label={tag} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Related works section component
export function RelatedWorks() {
  const projects = [
    { image: imgProject1, title: "Quantum Leap", tag: "User Interface Design" },
    { image: imgProject2, title: "Echo Wave", tag: "Mobile App Development" },
    { image: imgProject3, title: "Nebula Project", tag: "Brand Identity" },
    { image: imgProject4, title: "Aether Works", tag: "Website Redesign" },
  ];

  return (
    <div className="content-stretch flex flex-col gap-[32px] max-md:gap-[16px] items-start relative w-full">
      <p className="css-4hzbpn font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#151415] text-[24px] max-md:text-[20px] w-full">
        Related works
      </p>
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full flex-wrap">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}

export default RelatedWorks;
