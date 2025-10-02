import type { PortfolioProject } from "@/types";

interface PortfolioCardProps {
  project: PortfolioProject;
  baseUrl?: string;
}

export default function PortfolioCard({
  project,
  baseUrl = "http://localhost:1337",
}: PortfolioCardProps) {
  const coverUrl = project.image?.url;

  // Extract text from description blocks
  const descriptionText =
    project.description
      ?.map((block) => block.children.map((child) => child.text).join(""))
      .join(" ") || "";

  return (
    <div className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100">
      {/* Image Container with Overlay */}
      {coverUrl && (
        <div className="relative h-56 overflow-hidden bg-gray-200">
          <img
            src={`${baseUrl}${coverUrl}`}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Demo Link Overlay */}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            >
              <span className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                View Demo →
              </span>
            </a>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        {descriptionText && (
          <p className="text-gray-600 leading-relaxed line-clamp-3">
            {descriptionText}
          </p>
        )}

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.map((tech, index) => (
              <span
                key={`${tech.name}-${index}`}
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                {tech.icon?.url && (
                  <img
                    src={`${baseUrl}${tech.icon.url}`}
                    alt={tech.name}
                    className="w-4 h-4 object-contain"
                  />
                )}
                {tech.name}
              </span>
            ))}
          </div>
        )}

        {/* Footer with metadata */}
        <div className="pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {new Date(project.createdAt).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-300"
            >
              Live Demo →
            </a>
          )}
        </div>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-indigo-600/10 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500" />
    </div>
  );
}
