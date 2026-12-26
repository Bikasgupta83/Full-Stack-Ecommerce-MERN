import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AD from "../assets/images/ad.jpg";
import CountdownTimer from "./CountdownTimer";

export default function PromoBanner({
  eyebrow = "Limited Release",
  title = "Precision audio, engineered for quiet focus.",
  description = "Save up to 30% on flagship headphones and portable speakers through the end of the week.",
  cta = "Shop audio",
  to = "/explore?category=headphones",
  image = AD,
}) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-[#171614] text-[#FAF9F7] border border-[#2E2C28]">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-6 relative z-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2410C]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D6D3D1]">
              {eyebrow}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.1] tracking-[-0.025em] max-w-xl">
            {title}
          </h3>

          <p className="text-sm sm:text-base text-[#A8A29E] max-w-md leading-relaxed">
            {description}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-5">
            <CountdownTimer minutes={345} dark />
            <Link
              to={to}
              className="inline-flex items-center gap-2 bg-[#FAF9F7] text-[#171614] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#E5E2DC] transition-colors"
            >
              {cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Media */}
        <div className="lg:col-span-5 relative h-64 sm:h-72 lg:h-full min-h-[280px] lg:min-h-[380px] overflow-hidden">
          <img
            src={image}
            alt="Audio collection"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#171614] via-[#171614]/25 to-transparent" />
        </div>
      </div>
    </div>
  );
}
