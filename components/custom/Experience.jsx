import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function Experience({ isDark, items = [] }) {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center px-4 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <Briefcase className="inline-block mr-4" />
          Experience
        </h2>

        <div className="space-y-6">
          {items.map((exp, idx) => (
            <Card
              key={idx}
              className={`${
                isDark
                  ? "bg-gray-900 border-gray-800 text-white"
                  : "bg-gray-100 border-gray-300 text-black"
              } backdrop-blur-sm bg-opacity-50 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl relative overflow-hidden`}
            >
              <div
                className={`absolute inset-0 border-2 ${
                  isDark ? "border-white/10" : "border-black/10"
                } rounded-lg pointer-events-none`}
              />
              <div
                className={`absolute -inset-1 ${
                  isDark ? "bg-white" : "bg-black"
                } opacity-0 hover:opacity-10 blur-xl transition-opacity`}
              />

              <CardHeader>
                <CardTitle className="text-2xl">{exp.title}</CardTitle>
                <CardDescription
                  className={`text-lg ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {exp.company} | {exp.period}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className={isDark ? "text-white" : "text-black"}>
                        ▹
                      </span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
