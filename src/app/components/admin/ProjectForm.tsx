import { useState, useRef } from "react";
import { useProjects } from "@/context/ProjectsContext";
import { ProjectData, FilterType } from "@/store/projectsStore";

interface ProjectFormProps {
  initialData?: ProjectData;
  onSubmit: (data: Omit<ProjectData, "id" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
}

export function ProjectForm({ initialData, onSubmit, onCancel }: ProjectFormProps) {
  const { filterOptions, availableImages } = useProjects();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initialData?.name || "");
  const [image, setImage] = useState(initialData?.image || availableImages[0]?.path || "");
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [categories, setCategories] = useState<FilterType[]>(
    initialData?.category || ["All"]
  );
  const [newTag, setNewTag] = useState("");
  const [imageSource, setImageSource] = useState<"preset" | "upload" | "url">("preset");
  const [imageUrl, setImageUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) {
      newErrors.name = "Project name is required";
    }
    if (!image) {
      newErrors.image = "Project image is required";
    }
    if (tags.length === 0) {
      newErrors.tags = "At least one tag is required";
    }
    if (categories.length === 0 || (categories.length === 1 && categories[0] === "All")) {
      newErrors.categories = "Select at least one category besides All";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const categoryWithAll: FilterType[] = categories.includes("All")
      ? categories
      : ["All", ...categories];

    onSubmit({
      name: name.trim(),
      image,
      tags,
      category: categoryWithAll,
    });
  };

  const handleAddTag = () => {
    const trimmedTag = newTag.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setNewTag("");
      setErrors({ ...errors, tags: "" });
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleCategoryToggle = (category: FilterType) => {
    if (category === "All") return;
    if (categories.includes(category)) {
      setCategories(categories.filter((c) => c !== category));
    } else {
      setCategories([...categories, category]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImage(result);
        setErrors({ ...errors, image: "" });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlSubmit = () => {
    if (imageUrl.trim()) {
      setImage(imageUrl.trim());
      setErrors({ ...errors, image: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#e8e8e8] p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#151415] mb-2">
              Project Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors({ ...errors, name: "" });
              }}
              placeholder="Enter project name"
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26522] transition-all ${
                errors.name ? "border-red-500" : "border-[#e8e8e8]"
              }`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#151415] mb-2">
              Tags *
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder="Add a tag"
                className="flex-1 px-4 py-3 border border-[#e8e8e8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26522]"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-3 bg-[#151415] text-white rounded-xl hover:bg-[#2a2a2a] transition-colors"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f9f6f2] text-[#151415] rounded-full"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-[#7d7b79] hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
            {errors.tags && <p className="text-red-500 text-sm mt-1">{errors.tags}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#151415] mb-2">
              Categories *
            </label>
            <div className="flex flex-wrap gap-2">
              {filterOptions
                .filter((opt) => opt !== "All")
                .map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryToggle(category)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      categories.includes(category)
                        ? "bg-[#f26522] text-white border-[#f26522]"
                        : "bg-white text-[#7d7b79] border-[#e8e8e8] hover:border-[#f26522]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
            </div>
            {errors.categories && <p className="text-red-500 text-sm mt-1">{errors.categories}</p>}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#151415] mb-2">
              Project Image *
            </label>
            
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setImageSource("preset")}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  imageSource === "preset"
                    ? "bg-[#151415] text-white border-[#151415]"
                    : "bg-white text-[#7d7b79] border-[#e8e8e8]"
                }`}
              >
                Preset Images
              </button>
              <button
                type="button"
                onClick={() => setImageSource("upload")}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  imageSource === "upload"
                    ? "bg-[#151415] text-white border-[#151415]"
                    : "bg-white text-[#7d7b79] border-[#e8e8e8]"
                }`}
              >
                Upload
              </button>
              <button
                type="button"
                onClick={() => setImageSource("url")}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  imageSource === "url"
                    ? "bg-[#151415] text-white border-[#151415]"
                    : "bg-white text-[#7d7b79] border-[#e8e8e8]"
                }`}
              >
                URL
              </button>
            </div>

            {imageSource === "preset" && (
              <div className="grid grid-cols-3 gap-3">
                {availableImages.map((img) => (
                  <button
                    key={img.name}
                    type="button"
                    onClick={() => {
                      setImage(img.path);
                      setErrors({ ...errors, image: "" });
                    }}
                    className={`aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                      image === img.path
                        ? "border-[#f26522] ring-2 ring-[#f26522]/30"
                        : "border-transparent hover:border-[#e8e8e8]"
                    }`}
                  >
                    <img
                      src={img.path}
                      alt={img.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {imageSource === "upload" && (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-12 border-2 border-dashed border-[#e8e8e8] rounded-xl hover:border-[#f26522] transition-colors"
                >
                  <svg className="w-12 h-12 mx-auto text-[#7d7b79] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-[#7d7b79]">Click to upload an image</p>
                </button>
              </div>
            )}

            {imageSource === "url" && (
              <div className="flex gap-2">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="flex-1 px-4 py-3 border border-[#e8e8e8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26522]"
                />
                <button
                  type="button"
                  onClick={handleImageUrlSubmit}
                  className="px-4 py-3 bg-[#151415] text-white rounded-xl hover:bg-[#2a2a2a] transition-colors"
                >
                  Load
                </button>
              </div>
            )}

            {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
          </div>

          {image && (
            <div>
              <label className="block text-sm font-medium text-[#151415] mb-2">
                Preview
              </label>
              <div className="aspect-video rounded-xl overflow-hidden border border-[#e8e8e8]">
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8 pt-8 border-t border-[#e8e8e8]">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-[#e8e8e8] text-[#7d7b79] rounded-xl hover:bg-[#f9f6f2] transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-8 py-3 bg-[#f26522] text-white rounded-xl hover:bg-[#d9561c] transition-colors font-medium"
        >
          {initialData ? "Update Project" : "Add Project"}
        </button>
      </div>
    </form>
  );
}
