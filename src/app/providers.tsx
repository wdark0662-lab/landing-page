"use client";

import { ReactNode } from "react";
import { ProjectsProvider } from "@/context/ProjectsContext";
import { AuthProvider } from "@/context/AuthContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ProjectsProvider>
        {children}
      </ProjectsProvider>
    </AuthProvider>
  );
}
