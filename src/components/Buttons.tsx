import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  label: string;
  href: string;
  variant?: "primary" | "ghost";
};

export function Button({ label, href, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition";
  const styles =
    variant === "primary"
      ? "bg-accent text-white shadow-glow hover:shadow-[0_0_40px_rgba(124,92,255,0.6)]"
      : "border border-white/20 text-slate-200 hover:border-accent hover:text-white";

  return (
    <a className={`${base} ${styles}`} href={href}>
      {label}
      <ArrowUpRight size={16} />
    </a>
  );
}

