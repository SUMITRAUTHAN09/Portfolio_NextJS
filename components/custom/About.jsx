import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

export default function About({ isDark }) {
  return (
    <section id="about" className="min-h-screen flex items-center px-4 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="inline-block mr-4">★</span> About Me
        </h2>

        <Card
          className={`${
            isDark
              ? "bg-gray-900 border-gray-800"
              : "bg-gray-100 border-gray-300"
          } backdrop-blur-sm bg-opacity-50 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl relative overflow-hidden`}
        >
          <div
            className={`absolute inset-0 border-2 ${
              isDark ? "border-white/20" : "border-black/20"
            } rounded-lg pointer-events-none`}
          />

          <div
            className={`absolute -inset-1 ${
              isDark ? "bg-white" : "bg-black"
            } opacity-0 hover:opacity-10 blur-xl transition-opacity`}
          />

          <CardContent className="p-8 text-lg leading-relaxed">
            <p className="mb-6">
              Passionate software engineer with 5+ years of experience building
              scalable web applications. Specialized in modern JavaScript
              frameworks and cloud technologies.
            </p>
            <p className="mb-6">
              I thrive on solving complex problems and turning innovative ideas
              into reality through clean, efficient code.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>john.doe@email.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
