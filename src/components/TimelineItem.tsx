type TimelineItemProps = {
  title: string;
  organization: string;
  period: string;
  detail: string;
};

export default function TimelineItem({
  title,
  organization,
  period,
  detail
}: TimelineItemProps) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-accent shadow-glow" />
      <div className="glass rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-slate-300">{organization}</p>
          </div>
          <span className="text-xs text-slate-400">{period}</span>
        </div>
        <p className="mt-3 text-sm text-slate-300">{detail}</p>
      </div>
    </div>
  );
}

