import type { ReactNode } from "react";

const SKILLS = [
  "Full-Stack Development",
  "JavaScript (ES6+) & TypeScript",
  "React.js & Next.js",
  "Node.js & Express",
  "Python (Django & Flask)",
  "SQL (PostgreSQL / MySQL)",
  "Docker Containerization",
  "LLM Code Evaluation & RLHF",
  "Prompt Engineering",
  "Deterministic Testing & CI/CD",
  "Linux & Network Admin",
  "UI/UX Design & Figma",
  "RESTful API Architecture",
  "Adobe Creative Suite",
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        What I do
      </h3>
      <div className="rounded-4xl border border-foreground/5 bg-foreground/2 p-2 sm:p-4 dark:bg-foreground/5">
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-foreground/8 bg-background px-4 py-2 text-[14px] tracking-tight text-foreground/85 sm:text-[15px]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
