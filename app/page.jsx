"use client";
import { useState } from "react";
import About from "../components/custom/About";
import BackgroundParticles from "../components/custom/AnimatedBackground";
import Contact from "../components/custom/Contact";
import CursorEffect from "../components/custom/CursorEffect";
import Education from "../components/custom/Education";
import Experience from "../components/custom/Experience";
import Hero from "../components/custom/Hero";
import Projects from "../components/custom/Projects";
import Skills from "../components/custom/Skills";
import ThemeToggle from "../components/custom/ThemeToggle";

const defaultSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Docker",
  "MongoDB",
  "PostgreSQL",
  "GraphQL",
];

const defaultExperience = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovation Corp",
    period: "2022 - Present",
    achievements: [
      "Led development of microservices architecture serving 1M+ users",
      "Reduced deployment time by 60% through CI/CD optimization",
      "Mentored team of 5 junior developers",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions Ltd",
    period: "2020 - 2022",
    achievements: [
      "Built responsive web applications using React and Node.js",
      "Improved application performance by 40%",
      "Collaborated with cross-functional teams",
    ],
  },
];

const defaultEducation = [
  {
    degree: "Master of Computer Science",
    institution: "Tech University",
    year: "2020",
    gpa: "3.9/4.0",
  },
  {
    degree: "Bachelor of Software Engineering",
    institution: "Engineering College",
    year: "2018",
    gpa: "3.7/4.0",
  },
];

const defaultProjects = [
  {
    name: "E-Commerce Platform",
    tech: ["Next.js", "Stripe", "PostgreSQL"],
    desc: "Full-featured online store with payment integration",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    name: "Real-Time Chat App",
    tech: ["React", "Socket.io", "MongoDB"],
    desc: "Scalable messaging platform with 10k concurrent users",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "AI Analytics Dashboard",
    tech: ["Python", "TensorFlow", "React"],
    desc: "ML-powered business intelligence tool",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
];

export default function PortfolioPage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={`min-h-screen ${
        isDark ? "bg-black text-white" : "bg-white text-black"
      } relative overflow-hidden transition-colors duration-500`}
    >
      <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
      <BackgroundParticles isDark={isDark} particleCount={200} />

      <CursorEffect isDark={isDark} />

      <main className="relative z-10">
        <Hero
          isDark={isDark}
          onContactClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          onProjectsClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        />
        <About isDark={isDark} />
        <Skills isDark={isDark} skills={defaultSkills} />
        <Experience isDark={isDark} items={defaultExperience} />
        <Education isDark={isDark} items={defaultEducation} />
        <Projects isDark={isDark} items={defaultProjects} />
        <Contact isDark={isDark} />
        <footer
          className={`py-12 border-t ${
            isDark ? "border-gray-800" : "border-gray-300"
          }`}
        >
          <div className="max-w-6xl mx-auto px-4">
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
                © 2024 John Doe. Crafted with passion and code.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
