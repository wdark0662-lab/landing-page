import imgSlide1 from "@/assets/image 3-2.png";
import imgSlide2 from "@/assets/image 3-3.png";
import imgSlide3 from "@/assets/image 3-4.png";
import imgSlide4 from "@/assets/image 3-5.png";
import imgSlide5 from "@/assets/image 3-6.png";
import imgSlide6 from "@/assets/image 3-7.png";
import imgSlide7 from "@/assets/image 3-8.png";
import imgSlide8 from "@/assets/image 3-9.png";
import imgSlide9 from "@/assets/image 3-10.png";

// Individual slide component
interface SlideProps {
  image: string;
  name: string;
  bgColor?: string;
  objectFit?: "cover" | "contain";
}

function Slide({ image, name, bgColor = "white", objectFit = "cover" }: SlideProps) {
  const fitClass = objectFit === "contain" 
    ? "h-full max-w-full object-contain pointer-events-none"
    : "absolute inset-0 w-full h-full object-cover object-center pointer-events-none";
  
  const containerClass = objectFit === "contain"
    ? `bg-${bgColor} overflow-clip relative shrink-0 w-full aspect-[1440/810] flex items-center justify-center`
    : `bg-${bgColor} overflow-clip relative shrink-0 w-full aspect-[1440/810]`;

  return (
    <div className={containerClass} data-name={name}>
      <img alt="" className={fitClass} src={image} />
    </div>
  );
}

// Project slides gallery component
export function ProjectSlides() {
  const slides = [
    { image: imgSlide1.src, name: "Slide 16:9 - 1", bgColor: "white" },
    { image: imgSlide2.src, name: "Slide 16:9 - 3", bgColor: "white" },
    { image: imgSlide3.src, name: "Slide 16:9 - 4", bgColor: "white" },
    { image: imgSlide4.src, name: "Slide 16:9 - 5", bgColor: "white" },
    { image: imgSlide5.src, name: "Slide 16:9 - 6", bgColor: "white" },
    { image: imgSlide6.src, name: "Slide 16:9 - 7", bgColor: "black", objectFit: "contain" as const },
    { image: imgSlide7.src, name: "Slide 16:9 - 8", bgColor: "black" },
    { image: imgSlide8.src, name: "Slide 16:9 - 9", bgColor: "black" },
    { image: imgSlide9.src, name: "Slide 16:9 - 10", bgColor: "black" },
  ];

  return (
    <div className="content-stretch flex flex-col items-start relative w-full">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`${slide.bgColor === "black" ? "bg-black" : "bg-white"} overflow-clip relative shrink-0 w-full aspect-[1440/810] ${slide.objectFit === "contain" ? "flex items-center justify-center" : ""}`}
          data-name={slide.name}
        >
          <img 
            alt="" 
            className={slide.objectFit === "contain" 
              ? "h-full max-w-full object-contain pointer-events-none"
              : "absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            }
            src={slide.image} 
          />
        </div>
      ))}
    </div>
  );
}

export default ProjectSlides;
