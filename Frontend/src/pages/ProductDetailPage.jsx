import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
  Minus,
  Plus,
  Check,
  ArrowLeft,
} from "lucide-react";
import { productAPI } from "../services/api";
import ProductCard from "../components/ProductCard";
import RatingStars from "../components/RatingStars";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { toast } from "react-toastify";
import { resolveImageUrl } from "../utils/imageUrl";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    setSelectedImage(0);
    setSelectedColor(0);
    setQuantity(1);
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getProductById(id);
      const prod = response.data.product;
      setProduct(prod);

      if (prod.category?.slug) {
        const relatedRes = await productAPI.getProductsByCategory(prod.category.slug);
        setRelatedProducts(
          relatedRes.data.products.filter((p) => p._id !== id).slice(0, 4)
        );
      }
    } catch {
      toast.error("Product not found");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    await addToCart(product._id, quantity);
  };

  const handleWishlistToggle = async () => {
    if (isInWishlist(product._id)) {
      await removeFromWishlist(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 aspect-square bg-[#F2F0EC] rounded-lg animate-pulse" />
          <div className="lg:col-span-5 space-y-4 pt-4">
            <div className="h-4 w-24 bg-[#E5E2DC] rounded animate-pulse" />
            <div className="h-9 w-3/4 bg-[#E5E2DC] rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-[#E5E2DC] rounded animate-pulse" />
            <div className="h-24 w-full bg-[#F2F0EC] rounded animate-pulse mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-medium text-[#171614] mb-3">
          Product not found
        </h1>
        <p className="text-sm text-[#78716C] mb-6">
          This item may have been removed or is currently unavailable.
        </p>
        <Link to="/explore" className="btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to catalog
        </Link>
      </div>
    );
  }

  const rawImages =
    product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];
  const images =
    rawImages.length > 0
      ? rawImages.map((img) => resolveImageUrl(img))
      : ["https://via.placeholder.com/600x600?text=No+Image"];

  const basePrice = Number(product.price || 0);
  const discount = Number(product.discount || 0);
  const finalPrice = discount > 0 ? basePrice * (1 - discount / 100) : basePrice;
  const compareAt =
    product.oldPrice && Number(product.oldPrice) > finalPrice
      ? Number(product.oldPrice)
      : discount > 0
      ? basePrice
      : null;
  const inWishlist = isInWishlist(product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-[#78716C] mb-6 flex flex-wrap items-center gap-1.5">
        <Link to="/" className="hover:text-[#171614]">Home</Link>
        <span>/</span>
        <Link to="/explore" className="hover:text-[#171614]">Catalog</Link>
        {product.category && (
          <>
            <span>/</span>
            <Link
              to={`/explore?category=${product.category.slug}`}
              className="hover:text-[#171614]"
            >
              {product.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-[#171614] truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square bg-[#F2F0EC] border border-[#E5E2DC] rounded-lg overflow-hidden flex items-center justify-center p-8 sm:p-12">
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-[#C2410C] text-white font-mono text-xs font-medium px-2.5 py-1 rounded-sm tabular-nums">
                -{Math.round(discount)}%
              </span>
            )}
            <img
              src={images[selectedImage] || images[0]}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-5 gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square bg-[#F2F0EC] rounded-md border overflow-hidden p-2 transition-colors ${
                    selectedImage === i
                      ? "border-[#171614]"
                      : "border-[#E5E2DC] hover:border-[#A8A29E]"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Buy Box */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="border-b border-[#E5E2DC] pb-5 space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#78716C]">
              {product.brand && <span>{product.brand}</span>}
              {product.brand && product.category?.name && <span>·</span>}
              {product.category?.name && <span>{product.category.name}</span>}
            </div>

            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#171614] leading-tight">
              {product.name}
            </h1>

            {product.rating > 0 && (
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <RatingStars rating={product.rating} size="sm" />
                <span className="font-medium text-[#171614] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[#78716C] tabular-nums">
                  ({product.reviews || 0} reviews)
                </span>
              </div>
            )}

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-semibold text-[#171614] tabular-nums">
                ${finalPrice.toFixed(2)}
              </span>
              {compareAt && (
                <span className="text-base text-[#78716C] line-through tabular-nums">
                  ${compareAt.toFixed(2)}
                </span>
              )}
            </div>

            <div className="pt-1">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#166534]" />
                  In stock — {product.stock} available
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#991B1B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#991B1B]" />
                  Currently out of stock
                </span>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="field-label">Color</p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(i)}
                    aria-label={`Select color ${c}`}
                    className={`w-8 h-8 rounded-full border-2 p-0.5 transition-colors ${
                      selectedColor === i ? "border-[#171614]" : "border-transparent"
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: c }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Purchase actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="inline-flex items-center justify-between border border-[#E5E2DC] bg-white rounded-md h-12 px-1 sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="w-9 h-9 flex items-center justify-center rounded hover:bg-[#F2F0EC] disabled:opacity-30 transition-colors"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock || product.stock === 0}
                aria-label="Increase quantity"
                className="w-9 h-9 flex items-center justify-center rounded hover:bg-[#F2F0EC] disabled:opacity-30 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 btn-primary h-12 text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>

            <button
              type="button"
              onClick={handleWishlistToggle}
              aria-label={inWishlist ? "Remove from wishlist" : "Save to wishlist"}
              className={`h-12 w-full sm:w-12 flex items-center justify-center rounded-md border transition-colors ${
                inWishlist
                  ? "border-[#C2410C] bg-[#FFF7ED] text-[#C2410C]"
                  : "border-[#E5E2DC] bg-white text-[#171614] hover:border-[#171614]"
              }`}
            >
              <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
            </button>
          </div>

          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <div className="border-t border-[#E5E2DC] pt-5">
              <p className="field-label mb-3">Highlights</p>
              <ul className="space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#57534E]">
                    <Check className="h-4 w-4 text-[#166534] flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Service guarantees */}
          <div className="bg-white border border-[#E5E2DC] rounded-lg divide-y divide-[#E5E2DC] text-sm">
            <div className="flex items-center gap-3 p-4">
              <Truck className="h-4 w-4 text-[#57534E] flex-shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#171614] text-xs">Free Express Shipping</p>
                <p className="text-xs text-[#78716C]">On all orders over $140</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4">
              <RotateCcw className="h-4 w-4 text-[#57534E] flex-shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#171614] text-xs">30-Day Returns</p>
                <p className="text-xs text-[#78716C]">Unopened or lightly tested items</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4">
              <ShieldCheck className="h-4 w-4 text-[#57534E] flex-shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#171614] text-xs">1-Year Warranty</p>
                <p className="text-xs text-[#78716C]">Full manufacturer coverage included</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-10 border-t border-[#E5E2DC]">
          <div className="mb-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#78716C] mb-1">
              More to consider
            </p>
            <h2 className="text-2xl font-medium tracking-tight text-[#171614]">
              Related items
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {relatedProducts.map((p) => (
              <Link key={p._id} to={`/product/${p._id}`} className="block h-full">
                <ProductCard product={p} />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
