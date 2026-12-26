import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { orderAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { Package, ArrowRight } from "lucide-react";
import { resolveProductImage } from "../utils/imageUrl";

const statusStyles = {
  delivered: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  pending: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  processing: "bg-[#F2F0EC] text-[#171614] border-[#E5E2DC]",
  shipped: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]",
  cancelled: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getMyOrders();
      setOrders(response.data.orders);
    } catch {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
          <Package className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-medium text-[#171614] mb-2">
          Sign in to view orders
        </h1>
        <p className="text-sm text-[#78716C] mb-6 max-w-sm mx-auto">
          Track shipments and review your past purchases.
        </p>
        <Link to="/login" className="btn-primary">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="border-b border-[#E5E2DC] pb-5 mb-8">
        <p className="text-xs text-[#78716C] mb-2">
          <Link to="/" className="hover:text-[#171614]">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#171614]">My orders</span>
        </p>
        <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
          Order history
        </h1>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-44 bg-[#F2F0EC] rounded-lg animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-lg py-20 px-6 text-center">
          <div className="w-12 h-12 rounded-md bg-[#F2F0EC] flex items-center justify-center mx-auto mb-5 text-[#57534E]">
            <Package className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-medium text-[#171614] mb-1">
            No orders yet
          </h2>
          <p className="text-sm text-[#78716C] mb-6">
            When you place an order, it will appear here with tracking details.
          </p>
          <Link to="/explore" className="btn-primary">
            Start shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article key={order._id} className="bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
              {/* Order header */}
              <div className="bg-[#FAF9F7] border-b border-[#E5E2DC] px-5 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">
                    Order ID
                  </p>
                  <p className="font-mono text-sm font-medium text-[#171614]">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">
                    Date
                  </p>
                  <p className="text-sm text-[#171614]">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] mb-0.5">
                    Status
                  </p>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-sm border text-[11px] font-medium capitalize ${
                      statusStyles[order.status] || statusStyles.processing
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C]">
                    Total
                  </p>
                  <p className="font-mono text-sm font-semibold text-[#171614] tabular-nums">
                    ${Number(order.totalPrice).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="divide-y divide-[#F2F0EC] px-5 sm:px-6">
                {order.items.map((item, index) => (
                  <div key={index} className="py-4 flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#F2F0EC] border border-[#E5E2DC] rounded-md p-1.5 flex-shrink-0">
                      <img
                        src={resolveProductImage(item, "https://via.placeholder.com/100")}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#171614] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#78716C] tabular-nums">
                        Qty {item.quantity} × ${Number(item.price).toFixed(2)}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-[#171614] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer details */}
              <div className="border-t border-[#E5E2DC] bg-[#FAF9F7]/50 px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#57534E]">
                <div>
                  <p className="font-mono uppercase tracking-wider text-[10px] text-[#78716C] mb-1">
                    Shipping address
                  </p>
                  <p className="leading-relaxed">
                    {order.shippingAddress.fullName}, {order.shippingAddress.address},{" "}
                    {order.shippingAddress.city} {order.shippingAddress.postalCode},{" "}
                    {order.shippingAddress.country}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono uppercase tracking-wider text-[10px] text-[#78716C] mb-1">
                    Payment
                  </p>
                  <p className="capitalize">
                    {order.paymentMethod} ·{" "}
                    <span className={order.isPaid ? "text-[#166534] font-medium" : "text-[#92400E] font-medium"}>
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
