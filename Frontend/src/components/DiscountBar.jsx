import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function DiscountBar() {
  return (
    <div className="w-full bg-[#171614] text-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center gap-3 text-xs tracking-wide">
        <span className="text-[#FAF9F7]/85 truncate">
          Complimentary express shipping on orders over <span className="tabular-nums font-medium text-[#FAF9F7]">$140</span>
          <span className="hidden sm:inline text-[#FAF9F7]/40 mx-2">|</span>
          <span className="hidden sm:inline">Seasonal markdowns up to 50% off</span>
        </span>
        <Link
          to="/explore"
          className="inline-flex items-center gap-0.5 font-medium text-[#FAF9F7] border-b border-[#FAF9F7]/40 hover:border-[#FAF9F7] transition-colors whitespace-nowrap flex-shrink-0"
        >
          Shop now
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

export default DiscountBar;
