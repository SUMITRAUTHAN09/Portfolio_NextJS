import { Rocket } from "lucide-react";
import SkillsRow from "./SkillsRow";

export default function Skills({ isDark, skills = [] }) {
  const row1 = skills.slice(0, 5);
  const row2 = skills.slice(5, 10);

  return (
    <section id="skills" className="min-h-screen flex items-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <Rocket className="inline-block mr-4" />
          Technical Skills
        </h2>

        <SkillsRow items={row1} isDark={isDark} reverse={false} />
        <SkillsRow items={row2} isDark={isDark} reverse={true} />
      </div>
    </section>
  );
}
