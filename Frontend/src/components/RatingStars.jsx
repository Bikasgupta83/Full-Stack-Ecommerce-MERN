import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, size = "sm" }) {
  const round = Math.round(rating);
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${iconSize} ${
            i < round ? "text-[#B45309] fill-[#B45309]" : "text-[#D6D3D1]"
          }`}
        />
      ))}
    </div>
  );
}
