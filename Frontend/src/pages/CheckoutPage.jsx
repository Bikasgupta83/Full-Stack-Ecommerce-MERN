import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CreditCard, Banknote, Wallet, Lock } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { orderAPI } from "../services/api";
import { toast } from "react-toastify";
import { resolveImageUrl } from "../utils/imageUrl";

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex", icon: CreditCard },
  { id: "cash", label: "Cash on Delivery", desc: "Pay upon arrival", icon: Banknote },
  { id: "paypal", label: "PayPal", desc: "Fast digital checkout", icon: Wallet },
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, fetchCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cash");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      toast.error("Please login to checkout");
      return;
    }

    if (cart.items.length === 0) {
      navigate("/cart");
      toast.error("Your cart is empty");
      return;
    }

    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || "",
      }));
    }
  }, [isAuthenticated, cart, user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await orderAPI.createOrder({
        shippingAddress: { ...formData },
        paymentMethod,
      });

      toast.success("Order placed successfully!");
      await fetchCart();
      navigate("/orders");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to place order";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || cart.items.length === 0) {
    return null;
  }

  const shippingPrice = cart.total > 140 ? 0 : 10;
  const taxPrice = cart.total * 0.1;
  const totalPrice = cart.total + shippingPrice + taxPrice;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="border-b border-[#E5E2DC] pb-5 mb-8">
        <p className="text-xs text-[#78716C] mb-2">
          <Link to="/cart" className="hover:text-[#171614]">Bag</Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#171614]">Checkout</span>
        </p>
        <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
          Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Shipping + Payment */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#E5E2DC] rounded-lg p-6 sm:p-7 space-y-5">
              <h2 className="text-base font-medium text-[#171614] pb-3 border-b border-[#E5E2DC]">
                Shipping address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="field-label">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Alex Morgan"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="742 Market Street, Apt 4B"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="San Francisco"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Postal Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                    placeholder="94103"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    placeholder="United States"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 415 555 0198"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E5E2DC] rounded-lg p-6 sm:p-7 space-y-4">
              <h2 className="text-base font-medium text-[#171614] pb-3 border-b border-[#E5E2DC]">
                Payment method
              </h2>
              <div className="space-y-2.5">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3.5 p-4 rounded-md border cursor-pointer transition-colors ${
                        active
                          ? "border-[#171614] bg-[#FAF9F7]"
                          : "border-[#E5E2DC] hover:border-[#CFCAC1]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={active}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#171614]"
                      />
                      <Icon className="h-4 w-4 text-[#57534E] flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#171614]">{method.label}</p>
                        <p className="text-xs text-[#78716C]">{method.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#E5E2DC] rounded-lg p-6 sm:p-7 space-y-5">
            <h2 className="text-base font-medium text-[#171614] pb-3 border-b border-[#E5E2DC]">
              Order summary
            </h2>

            <div className="divide-y divide-[#F2F0EC] max-h-80 overflow-y-auto pr-1">
              {cart.items.map((item) => {
                const product = item.product;
                const price = product.discount
                  ? product.price * (1 - product.discount / 100)
                  : product.price;
                const subtotal = price * item.quantity;

                return (
                  <div key={item._id} className="py-3 flex items-center gap-3.5">
                    <div className="w-14 h-14 bg-[#F2F0EC] border border-[#E5E2DC] rounded-md p-1.5 flex-shrink-0">
                      <img
                        src={resolveImageUrl(
                          product.images?.[0] || product.image,
                          "https://via.placeholder.com/100"
                        )}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#171614] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#78716C] tabular-nums">
                        Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono text-sm tabular-nums text-[#171614]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5 text-sm pt-4 border-t border-[#E5E2DC]">
              <div className="flex justify-between">
                <span className="text-[#57534E]">Subtotal</span>
                <span className="font-mono tabular-nums">${cart.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Shipping</span>
                <span className={`font-mono tabular-nums ${shippingPrice === 0 ? "text-[#166534] font-medium" : ""}`}>
                  {shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Tax (10%)</span>
                <span className="font-mono tabular-nums">${taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E5E2DC]">
                <span className="font-medium text-[#171614]">Total</span>
                <span className="font-mono text-xl font-semibold tabular-nums text-[#171614]">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-12 text-sm"
            >
              <Lock className="h-3.5 w-3.5" />
              {loading ? "Placing order..." : `Place order — $${totalPrice.toFixed(2)}`}
            </button>

            <p className="text-[11px] text-[#78716C] text-center">
              Protected by 30-day returns and 1-year hardware warranty.
            </p>
          </aside>
        </div>
      </form>
    </section>
  );
};

export default CheckoutPage;
