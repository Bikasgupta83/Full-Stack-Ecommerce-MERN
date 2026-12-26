import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
      <div className="relative rounded-lg overflow-hidden bg-[#171614] min-h-[400px] sm:min-h-[460px] lg:min-h-[520px] flex">
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1800&q=85&auto=format&fit=crop"
          alt="Curated modern electronics"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/92 via-[#171614]/65 to-[#171614]/20" />

        <div className="relative z-10 flex flex-col justify-between p-7 sm:p-12 lg:p-16 w-full max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C2410C]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF9F7]/80">
              2026 Essentials Collection
            </span>
          </div>

          <div className="my-8 sm:my-10">
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-medium text-[#FAF9F7] leading-[1.05] tracking-[-0.03em]">
              Everyday hardware,{" "}
              <span className="font-serif italic font-normal text-[#F2E9E1]">
                chosen well.
              </span>
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#E5E2DC] max-w-md leading-relaxed">
              Phones, studio audio, cameras, and desk setups curated for build quality and lasting utility — shipped fast with a 30-day return guarantee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 bg-[#FAF9F7] text-[#171614] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#E5E2DC] transition-colors"
            >
              Shop collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/explore?category=headphones"
              className="inline-flex items-center gap-2 bg-transparent text-[#FAF9F7] border border-[#FAF9F7]/30 px-5 py-3 rounded-md text-sm font-medium hover:bg-[#FAF9F7]/10 transition-colors"
            >
              Explore audio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
