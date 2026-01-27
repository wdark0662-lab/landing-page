import { ProjectData } from "@/store/projectsStore";

interface ProjectListProps {
  projects: ProjectData[];
  onEdit: (project: ProjectData) => void;
  onDelete: (id: string) => void;
}

export function ProjectList({ projects, onEdit, onDelete }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="bg-white rounded-xl sm:rounded-2xl border border-[#e8e8e8] p-6 sm:p-8 lg:p-12 text-center">
        <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-[#e8e8e8] mb-3 sm:mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-lg sm:text-xl font-medium text-[#151415] mb-2">No projects yet</h3>
        <p className="text-[#7d7b79] text-sm sm:text-base">Add your first project to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
      {projects.map((project) => (
        <div
          key={project.id}
          className="bg-white rounded-xl sm:rounded-2xl border border-[#e8e8e8] overflow-hidden hover:shadow-lg transition-shadow group"
        >
          <div className="aspect-[16/11] relative overflow-hidden bg-[#f9f6f2]">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={() => onEdit(project)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white text-[#151415] rounded-lg hover:bg-[#f26522] hover:text-white transition-colors font-medium text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(project.id)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4">
            <h3 className="font-medium text-[#151415] text-base sm:text-lg mb-2 truncate">{project.name}</h3>
            
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 sm:py-1 bg-[#f9f6f2] text-[#7d7b79] text-[10px] sm:text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.category
                .filter((cat) => cat !== "All")
                .map((cat) => (
                  <span
                    key={cat}
                    className="px-2 py-0.5 sm:py-1 bg-[#f26522]/10 text-[#f26522] text-[10px] sm:text-xs rounded-full font-medium"
                  >
                    {cat}
                  </span>
                ))}
            </div>

            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-[#e8e8e8] flex items-center justify-between">
              <button
                onClick={() => onEdit(project)}
                className="text-[#f26522] hover:text-[#d9561c] text-xs sm:text-sm font-medium transition-colors"
              >
                Edit Project
              </button>
              <button
                onClick={() => onDelete(project.id)}
                className="text-red-500 hover:text-red-600 text-xs sm:text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
