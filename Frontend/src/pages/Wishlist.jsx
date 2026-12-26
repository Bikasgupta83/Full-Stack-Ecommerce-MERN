import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Wishlist() {
  const { wishlist, loading, fetchWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
          <Heart className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-medium text-[#171614] mb-2">
          Sign in to see saved items
        </h1>
        <p className="text-sm text-[#78716C] mb-6 max-w-sm mx-auto">
          Bookmark products you like and come back to them anytime.
        </p>
        <Link to="/login" className="btn-primary">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="border-b border-[#E5E2DC] pb-5 mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs text-[#78716C] mb-2">
            <Link to="/" className="hover:text-[#171614]">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[#171614]">Wishlist</span>
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
            Saved items
          </h1>
        </div>
        <span className="font-mono text-xs text-[#78716C] tabular-nums">
          {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-square bg-[#F2F0EC] rounded-lg animate-pulse" />
              <div className="h-4 w-3/4 bg-[#E5E2DC] rounded animate-pulse" />
            </div>
          ))}
        </div>
      ) : wishlist.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-lg py-20 px-6 text-center">
          <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
            <Heart className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-medium text-[#171614] mb-1">
            Nothing saved yet
          </h2>
          <p className="text-sm text-[#78716C] mb-6">
            Tap the heart icon on any product to save it here.
          </p>
          <Link to="/explore" className="btn-primary">
            Browse catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {wishlist.map((product) => (
            <Link key={product._id} to={`/product/${product._id}`} className="block h-full">
              <ProductCard product={product} variant="wishlist" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
