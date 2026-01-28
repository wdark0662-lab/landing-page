"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { projectsStore, ProjectData, FilterType, FILTER_OPTIONS, AVAILABLE_IMAGES } from "@/store/projectsStore";

interface ProjectsContextType {
  projects: ProjectData[];
  filterOptions: FilterType[];
  availableImages: typeof AVAILABLE_IMAGES;
  addProject: (project: Omit<ProjectData, "id" | "createdAt" | "updatedAt">) => ProjectData;
  updateProject: (id: string, updates: Partial<Omit<ProjectData, "id" | "createdAt">>) => ProjectData | null;
  deleteProject: (id: string) => boolean;
  resetToDefaults: () => void;
  refreshProjects: () => void;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectData[]>([]);

  const refreshProjects = useCallback(() => {
    setProjects(projectsStore.getProjects());
  }, []);

  useEffect(() => {
    refreshProjects();
  }, [refreshProjects]);

  const addProject = useCallback((project: Omit<ProjectData, "id" | "createdAt" | "updatedAt">) => {
    const newProject = projectsStore.addProject(project);
    refreshProjects();
    return newProject;
  }, [refreshProjects]);

  const updateProject = useCallback((id: string, updates: Partial<Omit<ProjectData, "id" | "createdAt">>) => {
    const updated = projectsStore.updateProject(id, updates);
    refreshProjects();
    return updated;
  }, [refreshProjects]);

  const deleteProject = useCallback((id: string) => {
    const result = projectsStore.deleteProject(id);
    refreshProjects();
    return result;
  }, [refreshProjects]);

  const resetToDefaults = useCallback(() => {
    projectsStore.resetToDefaults();
    refreshProjects();
  }, [refreshProjects]);

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        filterOptions: FILTER_OPTIONS,
        availableImages: AVAILABLE_IMAGES,
        addProject,
        updateProject,
        deleteProject,
        resetToDefaults,
        refreshProjects,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (context === undefined) {
    throw new Error("useProjects must be used within a ProjectsProvider");
  }
  return context;
}
