import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { categoryAPI } from "../services/api";
import { CategoryIcon } from "../utils/categoryIcons";

export default function HeroSection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryAPI.getCategories();
        setCategories(response.data.categories.slice(0, 8));
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Category index rail */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between bg-white border border-[#E5E2DC] rounded-lg p-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#78716C] mb-3 px-2">
              Departments
            </p>
            {loading ? (
              <div className="space-y-2 px-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-9 bg-[#F2F0EC] rounded animate-pulse" />
                ))}
              </div>
            ) : (
              <ul className="divide-y divide-[#F2F0EC]">
                {categories.map((category) => (
                  <li key={category._id}>
                    <Link
                      to={`/explore?category=${category.slug}`}
                      className="flex items-center justify-between py-2.5 px-2 text-sm text-[#171614] hover:bg-[#FAF9F7] rounded-md transition-colors group"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <CategoryIcon
                          name={category.name}
                          icon={category.icon}
                          className="h-4 w-4 text-[#78716C] group-hover:text-[#171614] transition-colors flex-shrink-0"
                        />
                        <span className="truncate font-medium text-[13.5px]">
                          {category.name}
                        </span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E] group-hover:text-[#171614] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            to="/explore"
            className="mt-4 pt-4 border-t border-[#E5E2DC] px-2 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-[#57534E] hover:text-[#171614] transition-colors"
          >
            <span>Browse all departments</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>

        {/* Right: Editorial hero frame */}
        <div className="lg:col-span-9 relative rounded-lg overflow-hidden bg-[#171614] min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&q=85&auto=format&fit=crop"
            alt="Curated modern electronics"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/92 via-[#171614]/65 to-[#171614]/20" />

          <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-14 w-full max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C2410C]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF9F7]/80">
                2026 Essentials Collection
              </span>
            </div>

            <div className="my-8 sm:my-10">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#FAF9F7] leading-[1.06] tracking-[-0.03em]">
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
      </div>
    </section>
  );
}
