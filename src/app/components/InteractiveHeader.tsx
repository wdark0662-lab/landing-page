import { Header } from "@/components/layout";

interface InteractiveHeaderProps {
  onNavigate: (section: string) => void;
  onCTAClick: () => void;
}

export function InteractiveHeader({ onNavigate, onCTAClick }: InteractiveHeaderProps) {
  return (
    <div 
      className="
        [&_p:hover]:text-[#f26522]
        [&_p:hover]:-translate-y-[2px]
        [&_p]:transition-all [&_p]:duration-300
        [&_p]:cursor-pointer
        [&_[data-name='Button']:hover]:scale-105
        [&_[data-name='Button']:hover]:transition-transform
        [&_[data-name='Button']:hover]:duration-300
        [&_[data-name='Button']:active]:scale-[0.98]
        [&_[data-name='Button']]:cursor-pointer
      "
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const text = target.textContent?.trim();
        
        // Handle navigation clicks
        if (text === "Projects") {
          onNavigate("projects");
        } else if (text === "Services") {
          onNavigate("services");
        } else if (text === "Manifesto") {
          onNavigate("manifesto");
        } else if (text === "Resources") {
          onNavigate("resources");
        } else if (text === "How it works") {
          onNavigate("how-it-works");
        } else if (text === "Try intigly") {
          onCTAClick();
        }
      }}
    >
      <div className="mx-auto">
        <Header />
      </div>
    </div>
  );
}
