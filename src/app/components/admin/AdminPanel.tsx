import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "@/context/ProjectsContext";
import { ProjectData } from "@/store/projectsStore";
import { ProjectList } from "./ProjectList";
import { ProjectForm } from "./ProjectForm";

type AdminView = "list" | "add" | "edit";

export function AdminPanel() {
  const navigate = useNavigate();
  const { projects, addProject, updateProject, deleteProject, resetToDefaults } = useProjects();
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
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="text-white/70 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-2xl font-semibold">Intigly Admin</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/70 text-sm">{projects.length} projects</span>
              <button
                onClick={() => navigate("/projects")}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm"
              >
                View Site
              </button>
            </div>
          </div>
        </div>
      </header>

      {notification && (
        <div
          className={`fixed top-20 right-6 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
            notification.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
          }`}
        >
          {notification.message}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-8">
        {view === "list" && (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-semibold text-[#151415]">Projects</h2>
                <p className="text-[#7d7b79] mt-1">Manage your portfolio projects</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleResetToDefaults}
                  className="px-4 py-2 border border-[#e8e8e8] text-[#7d7b79] hover:bg-[#e8e8e8] rounded-lg transition-colors"
                >
                  Reset to Defaults
                </button>
                <button
                  onClick={() => setView("add")}
                  className="px-6 py-2 bg-[#f26522] hover:bg-[#d9561c] text-white rounded-lg transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Project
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
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => setView("list")}
                className="text-[#7d7b79] hover:text-[#151415] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h2 className="text-3xl font-semibold text-[#151415]">Add New Project</h2>
            </div>
            <ProjectForm onSubmit={handleAddProject} onCancel={() => setView("list")} />
          </>
        )}

        {view === "edit" && editingProject && (
          <>
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => {
                  setView("list");
                  setEditingProject(null);
                }}
                className="text-[#7d7b79] hover:text-[#151415] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h2 className="text-3xl font-semibold text-[#151415]">Edit Project</h2>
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
