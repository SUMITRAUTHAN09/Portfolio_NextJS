"use client";

import { Button } from "@/components/ui/button";
import { Code, Github, Linkedin, Mail } from "lucide-react";
import CONSTANT, { NAVIGATION_LINKS } from "../../app/constant";

export default function Hero({ isDark, onContactClick, onProjectsClick }) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4"
    >
      <div className="max-w-6xl w-full text-center space-y-6 transform hover:scale-105 transition-transform duration-500">
        <div className="relative inline-block">
          <h1
            className={`text-7xl md:text-9xl font-bold mb-4 bg-clip-text text-transparent 
              bg-gradient-to-r from-gray-600 via-white to-green-500
              bg-[length:200%_auto]
              animate-[shine_10s_linear_infinite]
              `}
          >
            {CONSTANT.NAME}
          </h1>
        </div>

        <p
          className={`text-2xl md:text-4xl ${
            isDark ? "text-gray-300" : "text-gray-700"
          } font-light tracking-wider`}
        >
          {CONSTANT.ROLE}
        </p>

        <div className="flex gap-6 justify-center items-center pt-8">
          <Button
            onClick={onContactClick}
            variant="outline"
            className={`${
              isDark
                ? "bg-white text-black hover:bg-gray-200 border-white"
                : "bg-black text-white hover:bg-gray-800 border-black"
            } px-8 py-6 text-lg border-2 transform hover:scale-110 transition-all`}
          >
            <Mail className="mr-2" /> Contact Me
          </Button>

          <Button
            onClick={onProjectsClick}
            variant="outline"
            className={`${
              isDark
                ? "border-white text-white hover:bg-white hover:text-black"
                : "border-black text-black hover:bg-black hover:text-white"
            } px-8 py-6 text-lg transform hover:scale-110 transition-all`}
          >
            <Code className="mr-2" /> View Projects
          </Button>
        </div>

        <div className="flex gap-6 justify-center pt-8">
          <a
            href={NAVIGATION_LINKS.GITHUB}
            target="_blank"
            className="transform hover:scale-125 transition-transform"
          >
            <Github className="w-8 h-8" />
          </a>

          <a
            href={NAVIGATION_LINKS.LINKEDIN}
            target="_blank"
            className="transform hover:scale-125 transition-transform"
          >
            <Linkedin className="w-8 h-8" />
          </a>

          <a
            href={NAVIGATION_LINKS.EMAIL}
            className="transform hover:scale-125 transition-transform"
          >
            <Mail className="w-8 h-8" />
          </a>
        </div>
      </div>
    </section>
  );
}
