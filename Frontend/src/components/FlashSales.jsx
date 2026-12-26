import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import CountdownTimer from "./CountdownTimer";
import SectionHeaderBlock from "./SectionHeaderBlock";

function FlashSales({ flashDeals = [] }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (startIndex + visibleCount < flashDeals.length)
      setStartIndex(startIndex + 1);
  };

  return (
    <section className="mt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <SectionHeaderBlock label="Today's Offers" title="Flash Sales" />
        <div className="flex items-center gap-4">
          <CountdownTimer minutes={180} />
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous"
              className="p-2 rounded-md border border-[#E5E2DC] bg-white hover:border-[#171614] disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={startIndex + visibleCount >= flashDeals.length}
              aria-label="Next"
              className="p-2 rounded-md border border-[#E5E2DC] bg-white hover:border-[#171614] disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {flashDeals.slice(startIndex, startIndex + visibleCount).map((p) => (
          <ProductCard key={p._id || p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default FlashSales;
