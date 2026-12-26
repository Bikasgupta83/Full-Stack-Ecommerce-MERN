import { getBundledProductImages } from "./productAssets";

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

export function resolveProductImages(product, fallback) {
  const bundled = getBundledProductImages(product?.name || product?.title);
  if (bundled && bundled.length > 0) {
    return bundled;
  }

  const rawImages =
    product?.images && product.images.length > 0
      ? product.images
      : product?.image
      ? [product.image]
      : [];

  if (rawImages.length > 0) {
    return rawImages.map((img) => resolveImageUrl(img, fallback));
  }

  return fallback ? [fallback] : ["https://via.placeholder.com/400x400?text=No+Image"];
}

export function resolveProductImage(product, fallback) {
  return resolveProductImages(product, fallback)[0];
}
