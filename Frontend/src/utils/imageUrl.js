const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "").replace(/\/$/, "");

export function resolveImageUrl(
  src,
  fallback = "https://via.placeholder.com/400x400?text=No+Image"
) {
  if (!src) return fallback;
  if (
    /^(https?:)?\/\//i.test(src) ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }
  return `${API_ORIGIN}${src.startsWith("/") ? "" : "/"}${src}`;
}
