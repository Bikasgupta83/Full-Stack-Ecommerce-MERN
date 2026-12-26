import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { adminAPI, productAPI, categoryAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import {
  X,
  Plus,
  Edit,
  Trash2,
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  DollarSign,
} from "lucide-react";
import { CategoryIcon } from "../utils/categoryIcons";
import { resolveImageUrl, resolveProductImage, resolveProductImages } from "../utils/imageUrl";

const statusBadge = {
  delivered: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  pending: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  processing: "bg-[#F2F0EC] text-[#171614] border-[#E5E2DC]",
  shipped: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]",
  cancelled: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
};

const tabs = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: FolderTree },
  { id: "orders", label: "Orders", icon: ShoppingBag },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    oldPrice: "",
    discount: "",
    category: "",
    stock: "",
    rating: "",
    reviews: "",
    brand: "",
    features: "",
    colors: "",
    isActive: true,
  });
  const [productImages, setProductImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    icon: "Package",
    description: "",
  });

  useEffect(() => {
    const urls = productImages.map((file) => URL.createObjectURL(file));
    setImagePreviews(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [productImages]);

  useEffect(() => {
    if (user?.role !== "admin") {
      navigate("/");
      toast.error("Access denied. Admin only.");
      return;
    }
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "dashboard") {
        const statsRes = await adminAPI.getDashboardStats();
        setStats(statsRes.data.stats);
        setOrders(statsRes.data.recentOrders);
      } else if (activeTab === "products") {
        const [productsRes, categoriesRes] = await Promise.all([
          productAPI.getProducts({ limit: 100 }),
          categoryAPI.getCategories(),
        ]);
        setProducts(productsRes.data.products);
        setCategories(categoriesRes.data.categories);
      } else if (activeTab === "categories") {
        const categoriesRes = await categoryAPI.getCategories();
        setCategories(categoriesRes.data.categories);
      } else if (activeTab === "orders") {
        const ordersRes = await adminAPI.getAllOrders();
        setOrders(ordersRes.data.orders);
      }
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", productForm.name);
      formData.append("description", productForm.description);
      formData.append("price", productForm.price);
      if (productForm.oldPrice) formData.append("oldPrice", productForm.oldPrice);
      if (productForm.discount) formData.append("discount", productForm.discount);
      formData.append("category", productForm.category);
      formData.append("stock", productForm.stock);
      if (productForm.rating) formData.append("rating", productForm.rating);
      if (productForm.reviews) formData.append("reviews", productForm.reviews);
      if (productForm.brand) formData.append("brand", productForm.brand);
      if (productForm.features) formData.append("features", productForm.features);
      if (productForm.colors) formData.append("colors", productForm.colors);
      formData.append("isActive", productForm.isActive);

      productImages.forEach((file) => {
        formData.append("images", file);
      });

      if (editingProduct) {
        await adminAPI.updateProduct(editingProduct._id, formData);
        toast.success("Product updated successfully!");
      } else {
        await adminAPI.createProduct(formData);
        toast.success("Product created successfully!");
      }

      setShowProductModal(false);
      setEditingProduct(null);
      resetProductForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save product");
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await adminAPI.updateCategory(editingCategory._id, categoryForm);
        toast.success("Category updated successfully!");
      } else {
        await adminAPI.createCategory(categoryForm);
        toast.success("Category created successfully!");
      }

      setShowCategoryModal(false);
      setEditingCategory(null);
      resetCategoryForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save category");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await adminAPI.deleteProduct(productId);
      toast.success("Product deleted successfully!");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await adminAPI.deleteCategory(categoryId);
      toast.success("Category deleted successfully!");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete category");
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      oldPrice: product.oldPrice || "",
      discount: product.discount || "",
      category: product.category?._id || product.category,
      stock: product.stock,
      rating: product.rating || "",
      reviews: product.reviews || "",
      brand: product.brand || "",
      features: product.features?.join(", ") || "",
      colors: product.colors?.join(", ") || "",
      isActive: product.isActive,
    });
    setProductImages([]);
    setShowProductModal(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      icon: category.icon || "Package",
      description: category.description || "",
    });
    setShowCategoryModal(true);
  };

  const resetProductForm = () => {
    setProductForm({
      name: "",
      description: "",
      price: "",
      oldPrice: "",
      discount: "",
      category: "",
      stock: "",
      rating: "",
      reviews: "",
      brand: "",
      features: "",
      colors: "",
      isActive: true,
    });
    setProductImages([]);
  };

  const resetCategoryForm = () => {
    setCategoryForm({ name: "", icon: "Package", description: "" });
  };

  if (user?.role !== "admin") return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E2DC] pb-6 mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C] mb-1.5">
            Store Operations
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
            Admin Console
          </h1>
        </div>
        {activeTab === "products" && (
          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              resetProductForm();
              setShowProductModal(true);
            }}
            className="btn-primary text-xs"
          >
            <Plus className="h-4 w-4" />
            Add product
          </button>
        )}
        {activeTab === "categories" && (
          <button
            type="button"
            onClick={() => {
              setEditingCategory(null);
              resetCategoryForm();
              setShowCategoryModal(true);
            }}
            className="btn-primary text-xs"
          >
            <Plus className="h-4 w-4" />
            Add category
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide border-b border-[#E5E2DC] mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors ${
                active
                  ? "border-[#171614] text-[#171614] font-medium"
                  : "border-transparent text-[#78716C] hover:text-[#171614]"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {activeTab === "dashboard" && (
        <div className="space-y-8">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-28 bg-[#F2F0EC] rounded-lg animate-pulse" />
              ))}
            </div>
          ) : stats ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E5E2DC] rounded-lg bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E5E2DC] overflow-hidden">
                {[
                  { label: "Total Revenue", value: `$${Number(stats.totalRevenue).toFixed(2)}`, icon: DollarSign },
                  { label: "Orders", value: stats.totalOrders, icon: ShoppingBag },
                  { label: "Products", value: stats.totalProducts, icon: Package },
                  { label: "Customers", value: stats.totalUsers, icon: Users },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div key={metric.label} className="p-6">
                      <div className="flex items-center justify-between text-[#78716C] mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider">
                          {metric.label}
                        </span>
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </div>
                      <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#171614] tabular-nums">
                        {metric.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-[#E5E2DC] flex items-center justify-between">
                  <h2 className="text-base font-medium text-[#171614]">Recent orders</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="text-xs font-medium text-[#57534E] hover:text-[#171614]"
                  >
                    View all
                  </button>
                </div>
                {orders.length === 0 ? (
                  <p className="p-8 text-sm text-[#78716C] text-center">No recent orders yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#FAF9F7] text-[11px] font-mono uppercase tracking-wider text-[#78716C] border-b border-[#E5E2DC]">
                        <tr>
                          <th className="text-left px-6 py-3">Order</th>
                          <th className="text-left px-6 py-3">Customer</th>
                          <th className="text-left px-6 py-3">Total</th>
                          <th className="text-left px-6 py-3">Status</th>
                          <th className="text-left px-6 py-3">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2F0EC]">
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-[#FAF9F7]/70">
                            <td className="px-6 py-3.5 font-mono text-xs text-[#171614]">
                              #{order._id.slice(-8).toUpperCase()}
                            </td>
                            <td className="px-6 py-3.5 text-[#171614]">
                              {order.user?.name || "N/A"}
                            </td>
                            <td className="px-6 py-3.5 font-mono tabular-nums text-[#171614]">
                              ${Number(order.totalPrice).toFixed(2)}
                            </td>
                            <td className="px-6 py-3.5">
                              <span className={`inline-block px-2 py-0.5 border rounded-sm text-[11px] font-medium capitalize ${statusBadge[order.status] || statusBadge.processing}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-3.5 text-[#78716C] text-xs">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Products Tab */}
      {activeTab === "products" && (
        <div className="bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-sm text-[#78716C]">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#78716C]">No products found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAF9F7] text-[11px] font-mono uppercase tracking-wider text-[#78716C] border-b border-[#E5E2DC]">
                  <tr>
                    <th className="text-left px-6 py-3">Product</th>
                    <th className="text-left px-6 py-3">Price</th>
                    <th className="text-left px-6 py-3">Stock</th>
                    <th className="text-left px-6 py-3">Status</th>
                    <th className="text-right px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F0EC]">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-[#FAF9F7]/70">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <div className="w-10 h-10 bg-[#F2F0EC] border border-[#E5E2DC] rounded p-1 flex-shrink-0">
                            <img
                              src={resolveProductImage(product, "https://via.placeholder.com/80")}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-[#171614] truncate max-w-[260px]">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#78716C] truncate">
                              {product.brand || product.category?.name || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-[#171614]">
                        ${Number(product.price).toFixed(2)}
                      </td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-[#57534E]">
                        {product.stock}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className={`inline-block px-2 py-0.5 border rounded-sm text-[11px] font-medium ${
                          product.isActive
                            ? "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]"
                            : "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]"
                        }`}>
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditProduct(product)}
                            aria-label="Edit product"
                            className="p-2 rounded-md border border-[#E5E2DC] text-[#57534E] hover:text-[#171614] hover:border-[#171614] transition-colors"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product._id)}
                            aria-label="Delete product"
                            className="p-2 rounded-md border border-[#E5E2DC] text-[#57534E] hover:text-[#991B1B] hover:border-[#991B1B]/40 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === "categories" && (
        loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-[#F2F0EC] rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <div
                key={category._id}
                className="bg-white border border-[#E5E2DC] rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
                    <CategoryIcon name={category.name} icon={category.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-[#171614] truncate">{category.name}</h3>
                    <p className="text-xs text-[#78716C] line-clamp-2 mt-0.5">
                      {category.description || category.icon || "Department"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-[#F2F0EC]">
                  <button
                    type="button"
                    onClick={() => handleEditCategory(category)}
                    className="flex-1 btn-secondary py-1.5 text-xs"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(category._id)}
                    aria-label="Delete category"
                    className="p-1.5 rounded-md border border-[#E5E2DC] text-[#57534E] hover:text-[#991B1B] hover:border-[#991B1B]/40 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <div className="bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-sm text-[#78716C]">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#78716C]">No orders yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAF9F7] text-[11px] font-mono uppercase tracking-wider text-[#78716C] border-b border-[#E5E2DC]">
                  <tr>
                    <th className="text-left px-6 py-3">Order</th>
                    <th className="text-left px-6 py-3">Customer</th>
                    <th className="text-left px-6 py-3">Total</th>
                    <th className="text-left px-6 py-3">Status</th>
                    <th className="text-left px-6 py-3">Date</th>
                    <th className="text-right px-6 py-3">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F0EC]">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-[#FAF9F7]/70">
                      <td className="px-6 py-3.5 font-mono text-xs text-[#171614]">
                        #{order._id.slice(-8).toUpperCase()}
                      </td>
                      <td className="px-6 py-3.5 text-[#171614]">
                        {order.user?.name || "N/A"}
                      </td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-[#171614]">
                        ${Number(order.totalPrice).toFixed(2)}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className={`inline-block px-2 py-0.5 border rounded-sm text-[11px] font-medium capitalize ${statusBadge[order.status] || statusBadge.processing}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-[#78716C] text-xs">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <select
                          className="input-field py-1.5 px-2.5 text-xs w-auto inline-block"
                          onChange={async (e) => {
                            try {
                              await adminAPI.updateOrderStatus(order._id, e.target.value);
                              toast.success("Order status updated");
                              fetchData();
                            } catch {
                              toast.error("Failed to update order status");
                            }
                          }}
                          value={order.status}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 bg-[#171614]/50 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-[#E5E2DC] rounded-lg shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#E5E2DC] sticky top-0 bg-white z-10">
              <h2 className="text-lg font-medium text-[#171614]">
                {editingProduct ? "Edit product" : "Add product"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowProductModal(false);
                  setEditingProduct(null);
                  resetProductForm();
                }}
                className="p-1.5 text-[#78716C] hover:text-[#171614] rounded-md hover:bg-[#F2F0EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleProductSubmit} className="p-6 space-y-4">
              <div>
                <label className="field-label">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Description *</label>
                <textarea
                  required
                  rows="3"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="input-field resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Old Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.oldPrice}
                    onChange={(e) => setProductForm({ ...productForm, oldPrice: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Discount (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.discount}
                    onChange={(e) => setProductForm({ ...productForm, discount: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Stock *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Category *</label>
                <select
                  required
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Brand</label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="field-label">Rating (0–5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={productForm.rating}
                    onChange={(e) => setProductForm({ ...productForm, rating: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Reviews Count</label>
                <input
                  type="number"
                  value={productForm.reviews}
                  onChange={(e) => setProductForm({ ...productForm, reviews: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Features (comma separated)</label>
                <input
                  type="text"
                  value={productForm.features}
                  onChange={(e) => setProductForm({ ...productForm, features: e.target.value })}
                  placeholder="Active Noise Cancelling, 30h Battery, USB-C"
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Colors (comma separated)</label>
                <input
                  type="text"
                  value={productForm.colors}
                  onChange={(e) => setProductForm({ ...productForm, colors: e.target.value })}
                  placeholder="#171614, #E5E2DC, #C2410C"
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Product Images (up to 5)</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setProductImages(Array.from(e.target.files).slice(0, 5))}
                  className="input-field py-2 text-xs file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-medium file:bg-[#F2F0EC] file:text-[#171614]"
                />
                {(editingProduct || imagePreviews.length > 0) && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {editingProduct && resolveProductImages(editingProduct).map((img, i) => (
                      <div
                        key={`existing-${i}`}
                        className="w-16 h-16 bg-[#F2F0EC] border border-[#E5E2DC] rounded-md p-1"
                        title="Current product image"
                      >
                        <img
                          src={resolveImageUrl(img)}
                          alt=""
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                    {imagePreviews.map((preview, i) => (
                      <div
                        key={`new-${i}`}
                        className="w-16 h-16 bg-[#F2F0EC] border border-[#171614] rounded-md p-1"
                        title="New image to upload"
                      >
                        <img
                          src={preview}
                          alt=""
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <label className="flex items-center gap-2 text-sm text-[#171614] cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.isActive}
                  onChange={(e) => setProductForm({ ...productForm, isActive: e.target.checked })}
                  className="accent-[#171614] w-4 h-4"
                />
                Product is active in catalog
              </label>
              <div className="flex gap-3 pt-4 border-t border-[#E5E2DC]">
                <button type="submit" className="flex-1 btn-primary py-2.5">
                  {editingProduct ? "Save changes" : "Create product"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProductModal(false);
                    setEditingProduct(null);
                    resetProductForm();
                  }}
                  className="flex-1 btn-secondary py-2.5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-[#171614]/50 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-[#E5E2DC] rounded-lg shadow-modal max-w-md w-full">
            <div className="flex justify-between items-center px-6 py-4 border-b border-[#E5E2DC]">
              <h2 className="text-lg font-medium text-[#171614]">
                {editingCategory ? "Edit category" : "Add category"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowCategoryModal(false);
                  setEditingCategory(null);
                  resetCategoryForm();
                }}
                className="p-1.5 text-[#78716C] hover:text-[#171614] rounded-md hover:bg-[#F2F0EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCategorySubmit} className="p-6 space-y-4">
              <div>
                <label className="field-label">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="field-label">Icon Name</label>
                <input
                  type="text"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                  placeholder="Smartphone, Laptop, Headphones"
                  className="input-field"
                />
                <div className="flex items-center gap-2 mt-2 text-xs text-[#78716C]">
                  <span>Preview:</span>
                  <CategoryIcon name={categoryForm.name} icon={categoryForm.icon} className="h-4 w-4 text-[#171614]" />
                </div>
              </div>
              <div>
                <label className="field-label">Description</label>
                <textarea
                  rows="3"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="input-field resize-none"
                />
              </div>
              <div className="flex gap-3 pt-4 border-t border-[#E5E2DC]">
                <button type="submit" className="flex-1 btn-primary py-2.5">
                  {editingCategory ? "Save changes" : "Create category"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCategoryModal(false);
                    setEditingCategory(null);
                    resetCategoryForm();
                  }}
                  className="flex-1 btn-secondary py-2.5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
