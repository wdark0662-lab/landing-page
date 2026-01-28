"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BigCityPromotionsPage } from "@/app/components/BigCityPromotionsPage";
import { CTAModal } from "@/app/components/CTAModal";

export default function BigCityProjectPage() {
  const router = useRouter();

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
  });

  const handleBackToWorks = () => {
    router.push("/projects");
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      <BigCityPromotionsPage
        onBackToWorks={handleBackToWorks}
        onBackToHome={handleBackToHome}
      />
      <CTAModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        description={modalState.description}
      />
    </div>
  );
}
