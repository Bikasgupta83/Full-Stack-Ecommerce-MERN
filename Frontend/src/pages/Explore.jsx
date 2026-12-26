import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { productAPI, categoryAPI } from "../services/api";
import ProductCard from "../components/ProductCard";
import { toast } from "react-toastify";
import { Search, Grid3x3, X, ChevronLeft, ChevronRight } from "lucide-react";
import { CategoryIcon } from "../utils/categoryIcons";

const sortOptions = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" },
  { value: "discount-desc", label: "Biggest Discount" },
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || null;
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortOption, setSortOption] = useState("default");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Sync URL query params when navigating from Navbar/Hero/Footer
  useEffect(() => {
    const urlCat = searchParams.get("category") || null;
    const urlSearch = searchParams.get("search") || "";
    setSelectedCategory(urlCat);
    setSearchInput(urlSearch);
    setSearchQuery(urlSearch);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryAPI.getCategories();
        setCategories(response.data.categories);
      } catch (error) {
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, page, searchQuery, sortOption]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 12,
      };
      if (selectedCategory) params.category = selectedCategory;
      if (searchQuery) params.search = searchQuery;

      if (sortOption !== "default") {
        const [sortBy, sortOrder] = sortOption.split("-");
        params.sortBy = sortBy;
        params.sortOrder = sortOrder;
      }

      const response = await productAPI.getProducts(params);
      setProducts(response.data.products);
      setTotalPages(response.data.pagination.pages);
      setTotalCount(response.data.pagination.total ?? response.data.products.length);
    } catch (error) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const updateUrlParams = (cat, search) => {
    const next = new URLSearchParams();
    if (cat) next.set("category", cat);
    if (search) next.set("search", search);
    setSearchParams(next);
  };

  const handleCategoryClick = (slug) => {
    const nextCat = slug === selectedCategory ? null : slug;
    updateUrlParams(nextCat, searchQuery);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateUrlParams(selectedCategory, searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput("");
    setSortOption("default");
    updateUrlParams(null, "");
  };

  const activeCategoryName =
    categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="border-b border-[#E5E2DC] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#78716C] mb-2">
            <Link to="/" className="hover:text-[#171614]">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[#171614]">Catalog</span>
            {activeCategoryName && (
              <>
                <span className="mx-1.5">/</span>
                <span className="text-[#171614]">{activeCategoryName}</span>
              </>
            )}
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#171614]">
            {activeCategoryName || "All Products"}
          </h1>
        </div>
        <p className="font-mono text-xs text-[#78716C] tabular-nums">
          {totalCount} {totalCount === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Mobile category chips */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto scrollbar-hide pb-4 mb-2">
        <button
          type="button"
          onClick={() => handleCategoryClick(null)}
          className={`flex-shrink-0 px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
            !selectedCategory
              ? "bg-[#171614] text-[#FAF9F7] border-[#171614]"
              : "bg-white text-[#57534E] border-[#E5E2DC]"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category._id}
            type="button"
            onClick={() => handleCategoryClick(category.slug)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              selectedCategory === category.slug
                ? "bg-[#171614] text-[#FAF9F7] border-[#171614]"
                : "bg-white text-[#57534E] border-[#E5E2DC]"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24">
          <div className="bg-white border border-[#E5E2DC] rounded-lg p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#78716C] mb-3 px-2">
              Departments
            </p>
            <ul className="space-y-0.5">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick(null)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors ${
                    !selectedCategory
                      ? "bg-[#171614] text-[#FAF9F7] font-medium"
                      : "text-[#57534E] hover:bg-[#F2F0EC] hover:text-[#171614]"
                  }`}
                >
                  <Grid3x3 className="h-4 w-4 flex-shrink-0" strokeWidth={1.6} />
                  <span>All products</span>
                </button>
              </li>
              {categories.map((category) => {
                const active = selectedCategory === category.slug;
                return (
                  <li key={category._id}>
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(category.slug)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors ${
                        active
                          ? "bg-[#171614] text-[#FAF9F7] font-medium"
                          : "text-[#57534E] hover:bg-[#F2F0EC] hover:text-[#171614]"
                      }`}
                    >
                      <CategoryIcon
                        name={category.name}
                        icon={category.icon}
                        className="h-4 w-4 flex-shrink-0"
                        strokeWidth={1.6}
                      />
                      <span className="truncate">{category.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Main column */}
        <div className="lg:col-span-9 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <form onSubmit={handleSearch} className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C] pointer-events-none" />
              <input
                type="text"
                placeholder="Search by product name or brand..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input-field pl-10 pr-20"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium bg-[#171614] text-[#FAF9F7] rounded hover:bg-[#2F2D29] transition-colors"
              >
                Search
              </button>
            </form>

            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setPage(1);
              }}
              aria-label="Sort products"
              className="input-field sm:w-48 bg-white"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Active filters */}
          {(selectedCategory || searchQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => updateUrlParams(null, searchQuery)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F2F0EC] text-[#171614] rounded text-xs font-medium hover:bg-[#E5E2DC] transition-colors"
                >
                  {activeCategoryName}
                  <X className="h-3 w-3" />
                </button>
              )}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateUrlParams(selectedCategory, "")}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F2F0EC] text-[#171614] rounded text-xs font-medium hover:bg-[#E5E2DC] transition-colors"
                >
                  &ldquo;{searchQuery}&rdquo;
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-[#C2410C] hover:underline ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-square bg-[#F2F0EC] rounded-lg animate-pulse" />
                  <div className="h-4 w-3/4 bg-[#E5E2DC] rounded animate-pulse" />
                  <div className="h-4 w-1/3 bg-[#E5E2DC] rounded animate-pulse" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white border border-[#E5E2DC] rounded-lg py-16 px-6 text-center">
              <p className="text-lg font-medium text-[#171614] mb-1">
                No matching products
              </p>
              <p className="text-sm text-[#78716C] mb-6">
                Try adjusting your search query or switching to a different department.
              </p>
              <button type="button" onClick={clearFilters} className="btn-secondary">
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {products.map((product) => (
                  <Link
                    key={product._id}
                    to={`/product/${product._id}`}
                    className="block h-full"
                  >
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-6 border-t border-[#E5E2DC]">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="btn-secondary px-4 py-2 text-xs"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>
                  <span className="font-mono text-xs text-[#57534E] tabular-nums">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="btn-secondary px-4 py-2 text-xs"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
