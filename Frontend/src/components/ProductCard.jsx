import { Heart, Eye, Trash2, ShoppingBag, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { resolveImageUrl } from "../utils/imageUrl";

function ProductCard({ product, variant = "default" }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const productId = product._id || product.id;
  const name = product.name || product.title;
  const image = resolveImageUrl(product.images?.[0] || product.image);
  const basePrice = Number(product.price || 0);
  const discount = Number(product.discount || 0);
  const price = discount > 0 ? basePrice * (1 - discount / 100) : basePrice;
  const compareAt =
    product.oldPrice && Number(product.oldPrice) > price
      ? Number(product.oldPrice)
      : discount > 0
      ? basePrice
      : null;
  const rating = Number(product.rating || 0);
  const reviews = Number(product.reviews || 0);
  const inWishlist = isInWishlist(productId);
  const outOfStock = product.stock !== undefined && product.stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(productId, 1);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  const handleRemoveFromWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromWishlist(productId);
  };

  const handleView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/product/${productId}`);
  };

  return (
    <article className="group flex flex-col h-full bg-white border border-[#E5E2DC] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#CFCAC1]">
      {/* Media frame */}
      <div className="relative aspect-[4/4] bg-[#F2F0EC] overflow-hidden flex items-center justify-center p-5">
        {/* Status / Discount badge */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="inline-block bg-[#C2410C] text-white font-mono text-[11px] font-medium px-2 py-0.5 rounded-sm tabular-nums">
              -{Math.round(discount)}%
            </span>
          )}
          {outOfStock && (
            <span className="inline-block bg-[#171614] text-[#FAF9F7] font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
              Sold out
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
          {variant === "wishlist" ? (
            <button
              type="button"
              onClick={handleRemoveFromWishlist}
              aria-label="Remove from wishlist"
              className="w-8 h-8 rounded-md bg-white border border-[#E5E2DC] flex items-center justify-center text-[#57534E] hover:text-[#991B1B] hover:border-[#991B1B]/40 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          ) : variant === "viewOnly" ? (
            <button
              type="button"
              onClick={handleView}
              aria-label="View product"
              className="w-8 h-8 rounded-md bg-white border border-[#E5E2DC] flex items-center justify-center text-[#57534E] hover:text-[#171614] transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleWishlistToggle}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-8 h-8 rounded-md bg-white border border-[#E5E2DC] flex items-center justify-center transition-colors ${
                  inWishlist
                    ? "text-[#C2410C] border-[#C2410C]/30"
                    : "text-[#57534E] hover:text-[#171614] opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${inWishlist ? "fill-current" : ""}`}
                />
              </button>
              <button
                type="button"
                onClick={handleView}
                aria-label="Quick view"
                className="w-8 h-8 rounded-md bg-white border border-[#E5E2DC] hidden sm:flex items-center justify-center text-[#57534E] hover:text-[#171614] opacity-0 group-hover:opacity-100 transition-all"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>

        <img
          src={image || "https://via.placeholder.com/400x400?text=No+Image"}
          alt={name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />

        {/* Slide-up add to cart bar on desktop hover */}
        {variant === "default" && !outOfStock && (
          <button
            type="button"
            onClick={handleAddToCart}
            className="hidden sm:flex items-center justify-center gap-2 absolute inset-x-3 bottom-3 bg-[#171614] text-[#FAF9F7] text-xs font-medium py-2.5 rounded-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hover:bg-[#2F2D29]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to cart
          </button>
        )}
      </div>

      {/* Product metadata */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {(product.brand || product.category?.name) && (
            <p className="text-[11px] uppercase tracking-wider text-[#78716C] mb-1 truncate">
              {product.brand || product.category?.name}
            </p>
          )}
          <h3 className="text-sm font-medium text-[#171614] leading-snug line-clamp-2 min-h-[2.5rem]">
            {name}
          </h3>
        </div>

        <div className="space-y-2">
          {rating > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-[#57534E]">
              <Star className="h-3.5 w-3.5 text-[#B45309] fill-[#B45309]" />
              <span className="tabular-nums font-medium text-[#171614]">
                {rating.toFixed(1)}
              </span>
              <span className="text-[#A8A29E] tabular-nums">({reviews})</span>
            </div>
          )}

          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-[#171614] tabular-nums">
              ${price.toFixed(2)}
            </span>
            {compareAt && (
              <span className="text-xs text-[#78716C] line-through tabular-nums">
                ${compareAt.toFixed(2)}
              </span>
            )}
          </div>

          {/* Mobile add-to-cart action */}
          {variant === "default" && !outOfStock && (
            <button
              type="button"
              onClick={handleAddToCart}
              className="sm:hidden w-full mt-1 py-2 bg-[#171614] text-[#FAF9F7] rounded-md text-xs font-medium active:bg-[#2F2D29]"
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
