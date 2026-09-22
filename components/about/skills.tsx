import type { ReactNode } from "react";

const SKILLS = [
  "Full-Stack Development",
  "JavaScript (ES6+) & TypeScript",
  "React.js & Next.js",
  "PHP & Laravel",
  "Node.js & Express",
  "Python (Django & Flask)",
  "MVC & MVT Architecture",
  "SQL & Database Design (PostgreSQL / MySQL)",
  "Query Optimization & Indexing",
  "Supabase",
  "Cloudflare Pages & Workers",
  "Coolify & Self-Hosting",
  "Oracle Cloud OCI",
  "Serverless → Express Migration",
  "Docker Containerization",
  "Git & Version Control",
  "Unit & Deterministic Testing (CI/CD)",
  "Advanced Debugging & Code Evaluation",
  "LLM Code Evaluation & RLHF",
  "Prompt Engineering",
  "RESTful API Architecture",
  "Vue.js & Angular (Foundations)",
  "Linux & Network Admin",
  "UI/UX Design & Figma",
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
