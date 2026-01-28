"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { OurWorksPageComplete } from "@/app/components/ourWorksPageComplete";
import { CTAModal } from "@/app/components/CTAModal";

export default function ProjectsPage() {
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

  const handleNavigation = (section: string) => {
    if (section === "projects") {
      router.push("/projects");
    } else {
      router.push("/");
    }
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  const handleProjectClick = (projectName: string) => {
    if (projectName) {
      router.push("/projects/bigcity");
    }
  };

  const handleCTAClick = () => {
    setModalState({
      isOpen: true,
      title: "Get Started with Intigly",
      description: "Tell us about your project and we'll get back to you within 24 hours.",
    });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <div>
      <OurWorksPageComplete
        onNavigate={handleNavigation}
        onCTAClick={handleCTAClick}
        onBackToHome={handleBackToHome}
        onProjectClick={handleProjectClick}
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
