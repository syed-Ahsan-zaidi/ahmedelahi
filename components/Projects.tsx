import { PROJECTS } from "@/constants";
import Link from "next/link"; // Link use karein SEO ke liye

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-3xl font-bold mb-10 text-center">My Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            className="border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-card"
          >
            <h3 className="font-bold text-2xl">{project.title}</h3>
            <p className="text-gray-500 mt-3 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-5">
              {project.tech.map((t) => (
                <span 
                  key={t} 
                  className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <Link 
                href={project.link} 
                target="_blank" 
                className="text-blue-500 hover:underline inline-flex items-center gap-1 font-medium"
              >
                View Project →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
