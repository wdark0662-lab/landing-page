import imgScreenshot20251230At124859Pm1 from "../assets/image 3-1.png";

// Front-facing hero section for the BigCity Promotions project page.
// This combines the dark hero image at the top with the white information
// panel below (title, description, year, and project type) – matching
// the layout shown in the reference design.
export default function Slide() {
  return (
    <section
      className="bg-[#151415] w-full"
      data-name="Slide 16:9 - 2"
    >
      {/* Hero image strip */}
      <div className="bg-gradient-to-b from-[#444] to-[#151415] relative w-full aspect-[1440/452]  mx-auto">
        <img
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          src={imgScreenshot20251230At124859Pm1.src}
        />
      </div>

      {/* Information panel (BigCity Promotions) */}
      <div className="bg-white w-full">
        <div className=" mx-auto px-[70px] py-[72px] flex justify-between gap-12 max-lg:px-10 max-md:px-6 max-md:py-10 max-md:flex-col">
          {/* Left column: title + description */}
          <div className="max-w-[620px]">
            <h1 className="text-[32px] leading-[1.1] font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[#151415] mb-6">
              BigCity Promotions
            </h1>
            <p className="text-[14px] leading-[1.6] font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#7d7b79]">
              Bigcity Promotions is a marketing and promotions brand focused on high impact digital campaigns.
              We partnered with the team to create a cohesive brand and campaign system that brings clarity,
              consistency, and speed across social, video, and digital touch points enabling faster execution
              while strengthening brand recognition and creative direction.
            </p>
          </div>

          {/* Right column: meta information */}
          <div className="flex flex-col gap-10 min-w-[220px] max-md:min-w-0 max-md:w-full">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#7d7b79] mb-1 font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif]">
                Year
              </p>
              <p className="text-[14px] text-[#151415] font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif]">
                2025
              </p>
            </div>

            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#7d7b79] mb-1 font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif]">
                Project
              </p>
              <p className="text-[14px] text-[#151415] font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif]">
                Branding &amp; Website Redesign
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
