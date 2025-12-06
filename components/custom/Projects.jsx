import { Award } from "lucide-react";
import ProjectCard from "./ProjectCard";

export default function Projects({ isDark, items = [] }) {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center px-4 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <Award className="inline-block mr-4" />
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <ProjectCard key={i} project={p} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}
