import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Truck,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import CountdownTimer from "../components/CountdownTimer";
import CategoryCard from "../components/CategoryCard";
import PromoBanner from "../components/PromoBanner";
import ProductCard from "../components/ProductCard";
import HeroSection from "../components/HeroSection";
import SectionHeaderBlock from "../components/SectionHeaderBlock";
import { productAPI, categoryAPI } from "../services/api";
import { toast } from "react-toastify";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [flashDeals, setFlashDeals] = useState([]);
  const [bestSelling, setBestSelling] = useState([]);
  const [exploreProducts, setExploreProducts] = useState([]);
  const [newArrival, setNewArrival] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [categoriesRes, flashRes, bestRes, exploreRes] = await Promise.all([
        categoryAPI.getCategories(),
        productAPI.getProducts({ limit: 8, sortBy: "discount", sortOrder: "desc" }),
        productAPI.getProducts({ limit: 4, sortBy: "rating", sortOrder: "desc" }),
        productAPI.getProducts({ limit: 8 }),
      ]);

      setCategories(categoriesRes.data.categories);
      setFlashDeals(flashRes.data.products.filter((p) => p.discount > 0));
      setBestSelling(bestRes.data.products);
      setExploreProducts(exploreRes.data.products);

      if (exploreRes.data.products.length > 0) {
        const tall = exploreRes.data.products[0];
        const smalls = exploreRes.data.products.slice(1, 4);
        setNewArrival({ tall, smalls });
      }
    } catch (error) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const scrollFlash = (dir) => {
    const el = document.getElementById("flash-scroll");
    if (el) {
      el.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="hidden lg:block lg:col-span-3 h-[480px] bg-[#F2F0EC] rounded-lg animate-pulse" />
          <div className="lg:col-span-9 h-[420px] lg:h-[480px] bg-[#E5E2DC] rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-square bg-[#F2F0EC] rounded-lg animate-pulse" />
              <div className="h-4 w-3/4 bg-[#E5E2DC] rounded animate-pulse" />
              <div className="h-4 w-1/3 bg-[#E5E2DC] rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F7]">
      {/* HERO */}
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 mt-16 sm:mt-20">
        {/* FLASH SALES */}
        {flashDeals.length > 0 && (
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-5 border-b border-[#E5E2DC]">
              <SectionHeaderBlock label="Limited Time" title="Flash Sales" />
              <div className="flex flex-wrap items-center gap-4">
                <CountdownTimer minutes={180} />
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Scroll left"
                    onClick={() => scrollFlash(-1)}
                    className="w-9 h-9 rounded-md bg-white border border-[#E5E2DC] flex items-center justify-center text-[#171614] hover:border-[#171614] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll right"
                    onClick={() => scrollFlash(1)}
                    className="w-9 h-9 rounded-md bg-white border border-[#E5E2DC] flex items-center justify-center text-[#171614] hover:border-[#171614] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div
              id="flash-scroll"
              className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x"
            >
              {flashDeals.map((p) => (
                <Link
                  key={p._id}
                  to={`/product/${p._id}`}
                  className="flex-shrink-0 w-[230px] sm:w-[260px] lg:w-[calc(25%-15px)] snap-start"
                >
                  <ProductCard product={p} />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* BROWSE BY CATEGORY */}
        {categories.length > 0 && (
          <section>
            <div className="flex items-end justify-between gap-4 mb-7 pb-5 border-b border-[#E5E2DC]">
              <SectionHeaderBlock label="Departments" title="Browse by Category" />
              <Link
                to="/explore"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] hover:text-[#171614] transition-colors"
              >
                View catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {categories.map((c) => (
                <CategoryCard
                  key={c._id}
                  label={c.name}
                  icon={c.icon}
                  to={`/explore?category=${c.slug}`}
                />
              ))}
            </div>
          </section>
        )}

        {/* BEST SELLING */}
        {bestSelling.length > 0 && (
          <section>
            <div className="flex items-end justify-between gap-4 mb-7 pb-5 border-b border-[#E5E2DC]">
              <SectionHeaderBlock label="This Month" title="Best Sellers" />
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] hover:text-[#171614] transition-colors whitespace-nowrap"
              >
                Shop all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {bestSelling.map((p) => (
                <Link key={p._id} to={`/product/${p._id}`} className="block h-full">
                  <ProductCard product={p} />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* PROMO BANNER */}
        <section>
          <PromoBanner />
        </section>

        {/* EXPLORE OUR PRODUCTS */}
        {exploreProducts.length > 0 && (
          <section>
            <div className="flex items-end justify-between gap-4 mb-7 pb-5 border-b border-[#E5E2DC]">
              <SectionHeaderBlock label="Full Catalog" title="Explore Products" />
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] hover:text-[#171614] transition-colors whitespace-nowrap"
              >
                See all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {exploreProducts.map((p) => (
                <Link key={p._id} to={`/product/${p._id}`} className="block h-full">
                  <ProductCard product={p} />
                </Link>
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <Link to="/explore" className="btn-primary px-8 py-3">
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        )}

        {/* NEW ARRIVAL BENTO */}
        {newArrival && (
          <section>
            <div className="mb-7 pb-5 border-b border-[#E5E2DC]">
              <SectionHeaderBlock label="Featured" title="New Arrivals" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
              {/* Feature Left */}
              <Link
                to={`/product/${newArrival.tall._id}`}
                className="lg:col-span-6 relative rounded-lg overflow-hidden bg-[#171614] group min-h-[380px] sm:min-h-[480px] flex"
              >
                <img
                  src={
                    newArrival.tall.images?.[0] ||
                    newArrival.tall.image ||
                    "https://via.placeholder.com/600"
                  }
                  alt={newArrival.tall.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/92 via-[#171614]/35 to-transparent" />
                <div className="relative z-10 mt-auto p-7 sm:p-9 text-[#FAF9F7] max-w-md">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D6D3D1] mb-2">
                    In Focus
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight mb-2 line-clamp-2">
                    {newArrival.tall.name}
                  </h3>
                  <p className="text-sm text-[#D6D3D1] line-clamp-2 mb-5 leading-relaxed">
                    {newArrival.tall.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium border-b border-[#FAF9F7]/60 pb-0.5 group-hover:border-[#FAF9F7] transition-colors">
                    Shop item
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>

              {/* Stacked Right */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {newArrival.smalls.map((p, idx) => (
                  <Link
                    key={p._id}
                    to={`/product/${p._id}`}
                    className={`relative rounded-lg overflow-hidden bg-[#171614] group min-h-[220px] flex ${
                      idx === 0 ? "sm:col-span-2 sm:min-h-[240px]" : ""
                    }`}
                  >
                    <img
                      src={p.images?.[0] || p.image || "https://via.placeholder.com/400"}
                      alt={p.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/92 via-[#171614]/35 to-transparent" />
                    <div className="relative z-10 mt-auto p-5 sm:p-6 text-[#FAF9F7] max-w-sm">
                      <h4 className="text-lg font-medium tracking-tight mb-1 line-clamp-1">
                        {p.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#D6D3D1] line-clamp-1 mb-3">
                        {p.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-[#FAF9F7] border-b border-[#FAF9F7]/50 pb-0.5 group-hover:border-[#FAF9F7] transition-colors">
                        Explore
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SERVICE GUARANTEES */}
        <section className="border-t border-b border-[#E5E2DC] py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-[#E5E2DC]">
            <div className="flex items-start gap-4 md:pr-8">
              <div className="w-10 h-10 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
                <Truck className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#171614] mb-1">
                  Free Express Delivery
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Complimentary shipping on all orders over $140, dispatched within 24 hours.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:px-8">
              <div className="w-10 h-10 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
                <Headphones className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#171614] mb-1">
                  Dedicated Support
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Direct email and phone support from specialists who know every item we sell.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:pl-8">
              <div className="w-10 h-10 rounded-md bg-[#F2F0EC] flex items-center justify-center text-[#171614] flex-shrink-0">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#171614] mb-1">
                  30-Day Returns &amp; Warranty
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Hassle-free returns within 30 days plus a standard 1-year hardware warranty.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
