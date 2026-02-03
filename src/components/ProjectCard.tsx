import { ArrowUpRight } from "lucide-react";
import Badge from "./Badge";

type ProjectCardProps = {
  name: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  role: string;
  github: string;
  demo: string;
};

export default function ProjectCard({
  name,
  description,
  problem,
  solution,
  impact,
  stack,
  role,
  github,
  demo
}: ProjectCardProps) {
  return (
    <div className="glass group relative h-full overflow-hidden rounded-3xl p-6 transition hover:-translate-y-2 hover:border-accent/60">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="h-full w-full bg-gradient-to-br from-accent/20 via-transparent to-accent2/20" />
      </div>
      <div className="relative z-10 space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-primary">{name}</h3>
          <p className="mt-2 text-sm text-muted">{description}</p>
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p>
            <span className="text-primary">Problem:</span> {problem}
          </p>
          <p>
            <span className="text-primary">Solution:</span> {solution}
          </p>
          <p>
            <span className="text-primary">Impact:</span> {impact}
          </p>
          <p>
            <span className="text-primary">Role:</span> {role}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <Badge key={tech} label={tech} />
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-primary transition hover:border-accent hover:text-primary"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-primary transition hover:bg-white/20"
            href={demo}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

