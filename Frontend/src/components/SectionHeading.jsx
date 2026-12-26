export default function SectionHeading({ label }) {
  return (
    <div className="flex items-center gap-2.5 mb-6">
      <span className="h-px w-5 bg-[#C2410C]" />
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
        {label}
      </span>
    </div>
  );
}
