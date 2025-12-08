import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function ProjectCard({ project = {}, isDark }) {
  return (
    <Card
      className={`${
        isDark
          ? "bg-gray-900 border-gray-800 text-white"
          : "bg-gray-100 border-gray-300"
      } backdrop-blur-sm bg-opacity-50 transform hover:scale-150 hover:z-50 transition-all duration-300 hover:shadow-2xl cursor-pointer relative overflow-visible group`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div
        className={`absolute inset-0 border-2 ${
          isDark ? "border-white/10" : "border-black/10"
        } group-hover:border-white/30 rounded-lg pointer-events-none transition-all duration-300`}
      />
      <div
        className={`absolute -inset-1 ${
          isDark ? "bg-white" : "bg-black"
        } opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
      />

      <CardHeader className="relative z-10">
        <CardTitle className="text-xl">{project.name}</CardTitle>
      </CardHeader>

      <CardContent className="relative z-10">
        <p className={`mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {(project.tech || []).map((t, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className={`${
                isDark ? "border-white text-white" : "border-black text-black"
              }`}
            >
              {t}
            </Badge>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-500 underline absolute top-[-60] right-5"
        >
          View Project
        </a>
      </CardContent>
    </Card>
  );
}
