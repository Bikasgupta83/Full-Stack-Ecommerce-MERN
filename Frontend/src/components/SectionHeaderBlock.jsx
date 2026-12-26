export default function SectionHeaderBlock({ label, title, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <div className="flex items-center gap-2.5 mb-2">
          <span className="h-px w-5 bg-[#C2410C]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
            {label}
          </span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl font-medium text-[#171614] tracking-[-0.025em]">
        {title}
      </h2>
    </div>
  );
}
