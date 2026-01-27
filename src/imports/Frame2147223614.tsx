import { svgPaths } from "@/components/icons";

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
  return (
    <div className="content-stretch flex font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] gap-[16px] items-center leading-[normal] not-italic relative shrink-0 text-[16px] text-white">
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

function Frame1() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col items-start p-[6px] relative rounded-[18px] shrink-0">
      <Button />
    </div>
  );
}

export default function Frame2147223614(): React.JSX.Element {
  return (
    <div className=" content-stretch flex items-center justify-between left-0 right-0 px-[70px] max-md:px-[20px] py-[12px] w-full fixed padding-top-[40px] z-100" 
    style={{backgroundColor: "#333",
      color: "black",
      backdropFilter: "blur(40px)",
      opacity: 0.7,
      boxShadow: "2px 3px 10px 3px gray"}}
    
>
      <Layer />
      <Frame />
      <Frame1 />
    </div>
  );
}
