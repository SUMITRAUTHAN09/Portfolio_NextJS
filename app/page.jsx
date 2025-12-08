"use client";
import { useState } from "react";
import {
  defaultEducation,
  defaultExperience,
  defaultProjects,
  defaultSkills,
} from "../app/constant";
import BackgroundParticles from "../components/custom/AnimatedBackground";
import Background from "../components/custom/Background";
import Contact from "../components/custom/Contact";
import Education from "../components/custom/Education";
import Experience from "../components/custom/Experience";
import Projects from "../components/custom/Projects";
import Skills from "../components/custom/Skills";
import ThemeToggle from "../components/custom/ThemeToggle";
export default function PortfolioPage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <>
      <div className="relative z-50">
        <Background isDark={isDark} />
      </div>
      <section className="relative z-0">
        <div
          className={`min-h-screen ${
            isDark ? "bg-black text-white" : "bg-white text-black"
          } relative overflow-hidden transition-colors duration-500`}
        >
          <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
          <BackgroundParticles isDark={isDark} />
          <main className="relative z-5">
            <Skills isDark={isDark} skills={defaultSkills} />
            <Experience isDark={isDark} items={defaultExperience} />
            <Education isDark={isDark} items={defaultEducation} />
            <Projects isDark={isDark} items={defaultProjects} />
            <Contact isDark={isDark} />
            <footer
              className={`py-12 border-t ${
                isDark ? "border-gray-800" : "border-gray-300 bg-gray-300"
              }`}
            >
              <div className="max-w-8xl mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("home")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          Home
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("about")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          About
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("skills")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          Skills
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Experience</h3>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("experience")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          Work History
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("education")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          Education
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Projects</h3>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("projects")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          View All Projects
                        </button>
                      </li>
                      <li>
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noreferrer"
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          GitHub
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Connect</h3>
                    <ul className="space-y-2">
                      <li>
                        <button
                          onClick={() =>
                            document
                              .getElementById("contact")
                              ?.scrollIntoView({ behavior: "smooth" })
                          }
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          Contact Me
                        </button>
                      </li>
                      <li>
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noreferrer"
                          className={`${
                            isDark
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-black"
                          } transition-colors`}
                        >
                          LinkedIn
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="text-center pt-8 border-t">
                  <p
                    className={`${
                      isDark ? "text-gray-400" : "text-gray-600"
                    } text-lg`}
                  >
                    © 2025 SUMIT RAUTHAN. Crafted with passion and code.
                  </p>
                </div>
              </div>
            </footer>
          </main>
        </div>
      </section>
    </>
  );
}
