import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { resolveImageUrl } from "../utils/imageUrl";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, loading, updateCartItem, removeFromCart, fetchCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [coupon, setCoupon] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!coupon.trim()) return;
    toast.info("Coupon codes are not active right now. Enjoy free shipping over $140!");
    setCoupon("");
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
          <ShoppingBag className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-medium text-[#171614] mb-2">
          Sign in to view your bag
        </h1>
        <p className="text-sm text-[#78716C] mb-6 max-w-sm mx-auto">
          Your saved items and cart sync automatically when you sign in.
        </p>
        <Link to="/login" className="btn-primary">
          Sign in
        </Link>
      </div>
    );
  }

  if (loading && (!cart?.items || cart.items.length === 0)) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
        <div className="h-8 w-40 bg-[#E5E2DC] rounded animate-pulse" />
        <div className="h-32 w-full bg-[#F2F0EC] rounded-lg animate-pulse" />
        <div className="h-32 w-full bg-[#F2F0EC] rounded-lg animate-pulse" />
      </div>
    );
  }

  const cartItems = cart?.items || [];
  const cartTotal = Number(cart?.total || 0);
  const shippingCost = cartTotal > 140 ? 0 : 10;
  const freeShippingRemaining = Math.max(0, 140 - cartTotal);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="border-b border-[#E5E2DC] pb-5 mb-8">
        <p className="text-xs text-[#78716C] mb-2">
          <Link to="/" className="hover:text-[#171614]">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#171614]">Shopping bag</span>
        </p>
        <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
          Your bag{" "}
          {cartItems.length > 0 && (
            <span className="text-[#78716C] font-normal text-xl tabular-nums">
              ({cartItems.length})
            </span>
          )}
        </h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-lg py-20 px-6 text-center">
          <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-medium text-[#171614] mb-1">
            Your bag is empty
          </h2>
          <p className="text-sm text-[#78716C] mb-6">
            Explore the catalog to add something worth keeping.
          </p>
          <Link to="/explore" className="btn-primary">
            Continue shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items column */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free shipping indicator */}
            <div className="bg-[#F2F0EC] border border-[#E5E2DC] rounded-lg px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#171614]">
              <Truck className="h-4 w-4 text-[#57534E] flex-shrink-0" />
              {freeShippingRemaining === 0 ? (
                <span>You&apos;ve unlocked <strong>free express shipping</strong>.</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">${freeShippingRemaining.toFixed(2)}</strong> more for free express shipping.
                </span>
              )}
            </div>

            <div className="bg-white border border-[#E5E2DC] rounded-lg divide-y divide-[#E5E2DC]">
              {cartItems.map((item) => {
                const product = item.product || item;
                const productPrice = Number(product?.price || 0);
                const discount = Number(product?.discount || 0);
                const price =
                  discount > 0
                    ? productPrice * (1 - discount / 100)
                    : productPrice;
                const quantity = item?.quantity || 1;
                const subtotal = price * quantity;
                const maxStock = Math.min(product?.stock || 10, 10);

                return (
                  <div
                    key={item._id || item.id}
                    className="p-4 sm:p-5 flex gap-4 sm:gap-5 items-start sm:items-center"
                  >
                    <Link
                      to={`/product/${product?._id || product?.id}`}
                      className="w-20 h-20 sm:w-24 sm:h-24 bg-[#F2F0EC] border border-[#E5E2DC] rounded-md p-2 flex-shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={resolveImageUrl(
                          product?.images?.[0] || product?.image,
                          "https://via.placeholder.com/100"
                        )}
                        alt={product?.name || "Product"}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="min-w-0">
                        {product?.brand && (
                          <p className="text-[11px] uppercase tracking-wider text-[#78716C] mb-0.5">
                            {product.brand}
                          </p>
                        )}
                        <Link
                          to={`/product/${product?._id || product?.id}`}
                          className="text-sm sm:text-base font-medium text-[#171614] hover:underline line-clamp-1"
                        >
                          {product?.name || "Product"}
                        </Link>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-sm font-medium text-[#171614] tabular-nums">
                            ${price.toFixed(2)}
                          </span>
                          {product?.oldPrice && product.oldPrice > price && (
                            <span className="text-xs text-[#78716C] line-through tabular-nums">
                              ${Number(product.oldPrice).toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        {/* Stepper */}
                        <div className="inline-flex items-center border border-[#E5E2DC] rounded-md bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              quantity > 1 &&
                              updateCartItem(item._id || item.id, quantity - 1)
                            }
                            disabled={quantity <= 1}
                            aria-label="Decrease quantity"
                            className="p-2 text-[#57534E] hover:text-[#171614] disabled:opacity-30"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 font-mono text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              quantity < maxStock &&
                              updateCartItem(item._id || item.id, quantity + 1)
                            }
                            disabled={quantity >= maxStock}
                            aria-label="Increase quantity"
                            className="p-2 text-[#57534E] hover:text-[#171614] disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-mono text-sm font-semibold text-[#171614] tabular-nums min-w-[70px] text-right">
                            ${subtotal.toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item._id || item.id)}
                            aria-label="Remove item"
                            className="text-[#78716C] hover:text-[#991B1B] transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link to="/explore" className="btn-secondary text-xs">
                Continue shopping
              </Link>
            </div>
          </div>

          {/* Summary column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#E5E2DC] rounded-lg p-6 space-y-5">
            <h2 className="text-lg font-medium text-[#171614]">Order summary</h2>

            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="input-field py-2 text-xs"
              />
              <button
                type="submit"
                className="btn-secondary py-2 px-4 text-xs flex-shrink-0"
              >
                Apply
              </button>
            </form>

            <div className="space-y-3 text-sm pt-2 border-t border-[#E5E2DC]">
              <div className="flex justify-between">
                <span className="text-[#57534E]">Subtotal</span>
                <span className="font-mono tabular-nums text-[#171614]">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Shipping</span>
                <span
                  className={`font-mono tabular-nums ${
                    shippingCost === 0 ? "text-[#166534] font-medium" : "text-[#171614]"
                  }`}
                >
                  {shippingCost === 0 ? "Free" : "$10.00"}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E5E2DC]">
                <span className="font-medium text-[#171614]">Estimated total</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[#171614]">
                  ${(cartTotal + shippingCost).toFixed(2)}
                </span>
              </div>
              <p className="text-[11px] text-[#78716C]">
                Taxes are calculated at checkout.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/checkout")}
              className="w-full btn-primary h-12 text-sm"
            >
              Proceed to checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};

export default CartPage;
