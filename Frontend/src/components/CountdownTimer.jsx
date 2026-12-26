import { useEffect, useState } from "react";

function pad(n) {
  return n.toString().padStart(2, "0");
}

export default function CountdownTimer({ minutes = 180, dark = false }) {
  const [time, setTime] = useState(minutes * 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(time / 3600);
  const mins = Math.floor((time % 3600) / 60);
  const secs = time % 60;

  const boxClass = dark
    ? "bg-[#262420] border border-[#3A3732] text-[#FAF9F7]"
    : "bg-white border border-[#E5E2DC] text-[#171614]";

  const labelClass = dark ? "text-[#A8A29E]" : "text-[#78716C]";

  const segments = [
    { value: pad(hours), label: "hrs" },
    { value: pad(mins), label: "min" },
    { value: pad(secs), label: "sec" },
  ];

  return (
    <div className="inline-flex items-center gap-1.5" aria-label="Time remaining">
      {segments.map((seg, i) => (
        <div key={seg.label} className="flex items-center gap-1.5">
          <div className={`${boxClass} rounded-md px-2.5 py-1.5 min-w-[50px] text-center`}>
            <div className="font-mono text-sm sm:text-base font-semibold tabular-nums leading-none">
              {seg.value}
            </div>
            <div className={`text-[10px] uppercase tracking-wider mt-1 leading-none ${labelClass}`}>
              {seg.label}
            </div>
          </div>
          {i < segments.length - 1 && (
            <span className={`font-mono text-sm ${labelClass}`}>:</span>
          )}
        </div>
      ))}
    </div>
  );
}
