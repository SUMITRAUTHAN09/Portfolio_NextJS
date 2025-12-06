"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ isDark, setIsDark }) {
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-2xl transition-transform transform hover:scale-110 ${
        isDark ? "bg-white text-black" : "bg-black text-white"
      }`}
    >
      {isDark ? <Sun className="w-2 h-2" /> : <Moon className="w-2 h-2" />}
    </button>
  );
}
