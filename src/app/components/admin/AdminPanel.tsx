"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProjects } from "@/context/ProjectsContext";
import { useAuth } from "@/context/AuthContext";
import { ProjectData } from "@/store/projectsStore";
import { ProjectList } from "./ProjectList";
import { ProjectForm } from "./ProjectForm";

type AdminView = "list" | "add" | "edit";

export function AdminPanel() {
  const router = useRouter();
  const { projects, addProject, updateProject, deleteProject, resetToDefaults } = useProjects();
  const { user, logout } = useAuth();
  const [view, setView] = useState<AdminView>("list");
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddProject = (data: Omit<ProjectData, "id" | "createdAt" | "updatedAt">) => {
    try {
      addProject(data);
      showNotification("success", "Project added successfully!");
      setView("list");
    } catch {
      showNotification("error", "Failed to add project");
    }
  };

  const handleUpdateProject = (data: Omit<ProjectData, "id" | "createdAt" | "updatedAt">) => {
    if (!editingProject) return;
    try {
      updateProject(editingProject.id, data);
      showNotification("success", "Project updated successfully!");
      setView("list");
      setEditingProject(null);
    } catch {
      showNotification("error", "Failed to update project");
    }
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        deleteProject(id);
        showNotification("success", "Project deleted successfully!");
      } catch {
        showNotification("error", "Failed to delete project");
      }
    }
  };

  const handleEditProject = (project: ProjectData) => {
    setEditingProject(project);
    setView("edit");
  };

  const handleResetToDefaults = () => {
    if (window.confirm("This will reset all projects to default. Continue?")) {
      resetToDefaults();
      showNotification("success", "Projects reset to defaults!");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f6f2]">
      <header className="bg-[#151415] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[70px] py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => router.push("/")}
                className="text-white/70 hover:text-white transition-colors p-1"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold">Intigly Admin</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              {user && (
                <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
                  <span className="px-2 py-0.5 bg-[#f26522]/20 text-[#f26522] rounded-full text-[10px] font-medium">
                    {user.role}
                  </span>
                  <span className="truncate max-w-[120px]">{user.email}</span>
                </div>
              )}
              <span className="text-white/70 text-xs sm:text-sm hidden lg:inline">{projects.length} projects</span>
              <button
                onClick={() => router.push("/projects")}
                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-xs sm:text-sm"
              >
                View Site
              </button>
              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors text-xs sm:text-sm flex items-center gap-1"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {notification && (
        <div
          className={`fixed top-16 sm:top-20 right-4 sm:right-6 z-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg transition-all duration-300 text-sm sm:text-base ${
            notification.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
          }`}
        >
          {notification.message}
        </div>
      )}

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[70px] py-4 sm:py-6 lg:py-8">
        {view === "list" && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#151415]">Projects</h2>
                <p className="text-[#7d7b79] mt-1 text-sm sm:text-base">Manage your portfolio projects</p>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={handleResetToDefaults}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-[#e8e8e8] text-[#7d7b79] hover:bg-[#e8e8e8] rounded-lg transition-colors text-sm"
                >
                  Reset
                </button>
                <button
                  onClick={() => setView("add")}
                  className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-[#f26522] hover:bg-[#d9561c] text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="hidden sm:inline">Add Project</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            <ProjectList
              projects={projects}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
          </>
        )}

        {view === "add" && (
          <>
            <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button
                onClick={() => setView("list")}
                className="text-[#7d7b79] hover:text-[#151415] transition-colors p-1"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#151415]">Add New Project</h2>
            </div>
            <ProjectForm onSubmit={handleAddProject} onCancel={() => setView("list")} />
          </>
        )}

        {view === "edit" && editingProject && (
          <>
            <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button
                onClick={() => {
                  setView("list");
                  setEditingProject(null);
                }}
                className="text-[#7d7b79] hover:text-[#151415] transition-colors p-1"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#151415]">Edit Project</h2>
            </div>
            <ProjectForm
              initialData={editingProject}
              onSubmit={handleUpdateProject}
              onCancel={() => {
                setView("list");
                setEditingProject(null);
              }}
            />
          </>
        )}
      </main>
    </div>
  );
}
