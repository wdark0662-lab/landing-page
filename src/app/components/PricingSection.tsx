import { PricingCard } from "@/app/components/PricingCard";

interface PricingSectionProps {
  onStartClick: () => void;
}

export function PricingSection({ onStartClick }: PricingSectionProps) {
  return (
    <section className="w-full py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[#21140a] text-[48px] sm:text-[56px] mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#7d7b79] text-[18px] max-w-2xl mx-auto">
            One flat monthly rate for unlimited design requests. Pause or cancel anytime.
          </p>
        </div>
        
        {/* Pricing Card */}
        <div className="flex justify-center">
          <PricingCard onStartClick={onStartClick} />
        </div>
        
        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif] text-[#7d7b79] text-[14px]">
            All plans include unlimited revisions and dedicated design support
          </p>
        </div>
      </div>
    </section>
  );
}
