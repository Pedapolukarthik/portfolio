import type { LucideIcon } from "lucide-react";

type SkillCardProps = {
  title: string;
  icon: LucideIcon;
  items: string[];
  level: number;
};

export default function SkillCard({
  title,
  icon: Icon,
  items,
  level
}: SkillCardProps) {
  return (
    <div className="glass rounded-2xl p-6 shadow-xl">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-white/10 p-2 text-accent">
          <Icon size={20} />
        </span>
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
      </div>
      <p className="mt-4 text-sm text-muted">{items.join(" • ")}</p>
      <div className="mt-5 h-2 w-full rounded-full bg-white/10">
        <span
          className="block h-2 rounded-full bg-gradient-to-r from-accent to-accent2"
          style={{ width: `${level}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">{level}% proficiency</p>
    </div>
  );
}

