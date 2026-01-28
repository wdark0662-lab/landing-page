import imgScreenshot20251230At124912Pm1 from "../assets/image 3-2.png";
import imgScreenshot20251230At124653Pm1 from "../assets/image 3-3.png";
import imgScreenshot20251230At124932Pm1 from "../assets/image 3-4.png";
import imgScreenshot20251230At124943Pm1 from "../assets/image 3-5.png";
import imgScreenshot20251230At125129Pm1 from "../assets/image 3-6.png";
import imgScreenshot20251230At125122Pm1 from "../assets/image 3-7.png";
import imgScreenshot20251230At125111Pm1 from "../assets/image 3-8.png";
import imgScreenshot20251230At125148Pm1 from "../assets/image 3-9.png";
import imgScreenshot20251230At125252Pm1 from "../assets/image 3-10.png";

// Responsive slides with 16:9 aspect ratio that scale proportionally
function Slide() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 1">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At124912Pm1.src} 
      />
    </div>
  );
}

function Slide1() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 3">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At124653Pm1.src} 
      />
    </div>
  );
}

function Slide2() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 4">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At124932Pm1.src} 
      />
    </div>
  );
}

function Slide3() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 5">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At124943Pm1.src} 
      />
    </div>
  );
}

function Slide4() {
  return (
    <div className="bg-white overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 6">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At125129Pm1.src} 
      />
    </div>
  );
}

function Slide5() {
  return (
    <div className="bg-black overflow-clip relative shrink-0 w-full aspect-[1440/810] flex items-center justify-center" data-name="Slide 16:9 - 7">
      <img 
        alt="" 
        className="h-full max-w-full object-contain pointer-events-none" 
        src={imgScreenshot20251230At125122Pm1.src} 
      />
    </div>
  );
}

function Slide6() {
  return (
    <div className="bg-black overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 8">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At125111Pm1.src} 
      />
    </div>
  );
}

function Slide7() {
  return (
    <div className="bg-black overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 9">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At125148Pm1.src} 
      />
    </div>
  );
}

function Slide8() {
  return (
    <div className="bg-black overflow-clip relative shrink-0 w-full aspect-[1440/810]" data-name="Slide 16:9 - 10">
      <img 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        src={imgScreenshot20251230At125252Pm1.src} 
      />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative w-full">
      <Slide />
      <Slide1 />
      <Slide2 />
      <Slide3 />
      <Slide4 />
      <Slide5 />
      <Slide6 />
      <Slide7 />
      <Slide8 />
    </div>
  );
}
