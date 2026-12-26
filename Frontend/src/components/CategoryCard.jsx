import { Link } from "react-router-dom";
import { CategoryIcon } from "../utils/categoryIcons";

export default function CategoryCard({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="group bg-white border border-[#E5E2DC] rounded-lg px-4 py-6 flex flex-col items-center justify-center gap-3 text-center transition-colors duration-150 hover:border-[#171614] hover:bg-[#FAF9F7]"
    >
      <div className="w-11 h-11 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] transition-colors group-hover:bg-[#171614] group-hover:text-[#FAF9F7]">
        <CategoryIcon name={label} icon={icon} className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <span className="text-sm font-medium text-[#171614] truncate w-full">
        {label}
      </span>
    </Link>
  );
}
