import imgProject1Imported from "@/assets/image 2-1.png";
import imgProject2Imported from "@/assets/image 2-2.png";
import imgProject3Imported from "@/assets/image 2-3.png";
import imgProject4Imported from "@/assets/image 2-4.png";
import imgProject5Imported from "@/assets/image 2-5.png";
import imgProject6Imported from "@/assets/image 2-6.png";

const imgProject1 = imgProject1Imported.src;
const imgProject2 = imgProject2Imported.src;
const imgProject3 = imgProject3Imported.src;
const imgProject4 = imgProject4Imported.src;
const imgProject5 = imgProject5Imported.src;
const imgProject6 = imgProject6Imported.src;

export type FilterType = "All" | "Design" | "Production" | "Writing & Strategy" | "Development";

export interface ProjectData {
  id: string;
  name: string;
  image: string;
  tags: string[];
  category: FilterType[];
  createdAt: number;
  updatedAt: number;
}

export const FILTER_OPTIONS: FilterType[] = ["All", "Design", "Production", "Writing & Strategy", "Development"];

export const AVAILABLE_IMAGES = [
  { name: "BigCity Promotions", path: imgProject1 },
  { name: "B Delivery", path: imgProject2 },
  { name: "Frame Collective", path: imgProject3 },
  { name: "Pulse Media", path: imgProject4 },
  { name: "Flux Motion", path: imgProject5 },
  { name: "Atlas Digital", path: imgProject6 },
];

const generateId = () => `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const defaultProjects: ProjectData[] = [
  {
    id: generateId(),
    name: "BigCity Promotions",
    image: imgProject1,
    tags: ["Website Development", "Rebranding"],
    category: ["All", "Development", "Design"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: generateId(),
    name: "B Delivery",
    image: imgProject2,
    tags: ["Product Design", "Brand Identity"],
    category: ["All", "Design"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: generateId(),
    name: "Frame Collective",
    image: imgProject3,
    tags: ["Video Production", "Brand Films"],
    category: ["All", "Production"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: generateId(),
    name: "Pulse Media",
    image: imgProject4,
    tags: ["Social Media Design", "Campaign Creative"],
    category: ["All", "Design", "Writing & Strategy"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: generateId(),
    name: "Flux Motion",
    image: imgProject5,
    tags: ["Motion Design", "Animation"],
    category: ["All", "Production", "Design"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: generateId(),
    name: "Atlas Digital",
    image: imgProject6,
    tags: ["Web Design", "Website Development"],
    category: ["All", "Design", "Development"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

const STORAGE_KEY = "intigly_projects";

export const projectsStore = {
  getProjects(): ProjectData[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((p: ProjectData) => ({
          ...p,
          image: this.resolveImage(p.image),
        }));
      }
    } catch (e) {
      console.error("Error reading projects from localStorage:", e);
    }
    return defaultProjects;
  },

  resolveImage(imagePath: string): string {
    const imageMap: Record<string, string> = {
      "image 2-1.png": imgProject1,
      "image 2-2.png": imgProject2,
      "image 2-3.png": imgProject3,
      "image 2-4.png": imgProject4,
      "image 2-5.png": imgProject5,
      "image 2-6.png": imgProject6,
    };
    
    for (const [key, value] of Object.entries(imageMap)) {
      if (imagePath.includes(key) || imagePath === value) {
        return value;
      }
    }
    
    if (imagePath.startsWith("data:") || imagePath.startsWith("http") || imagePath.startsWith("/")) {
      return imagePath;
    }
    
    return imgProject1;
  },

  saveProjects(projects: ProjectData[]): void {
    try {
      const toStore = projects.map(p => ({
        ...p,
        image: this.getStorableImagePath(p.image),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (e) {
      console.error("Error saving projects to localStorage:", e);
    }
  },

  getStorableImagePath(imagePath: string): string {
    if (imagePath.startsWith("data:") || imagePath.startsWith("http")) {
      return imagePath;
    }
    
    const imageNames = ["image 2-1.png", "image 2-2.png", "image 2-3.png", "image 2-4.png", "image 2-5.png", "image 2-6.png"];
    for (const name of imageNames) {
      if (imagePath.includes(name.replace(" ", "%20")) || imagePath.includes(name)) {
        return name;
      }
    }
    
    return imagePath;
  },

  addProject(project: Omit<ProjectData, "id" | "createdAt" | "updatedAt">): ProjectData {
    const projects = this.getProjects();
    const newProject: ProjectData = {
      ...project,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    projects.push(newProject);
    this.saveProjects(projects);
    return newProject;
  },

  updateProject(id: string, updates: Partial<Omit<ProjectData, "id" | "createdAt">>): ProjectData | null {
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: Date.now(),
    };
    this.saveProjects(projects);
    return projects[index];
  },

  deleteProject(id: string): boolean {
    const projects = this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    if (filtered.length === projects.length) return false;
    this.saveProjects(filtered);
    return true;
  },

  resetToDefaults(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
