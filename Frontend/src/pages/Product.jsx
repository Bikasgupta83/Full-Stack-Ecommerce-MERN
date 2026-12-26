import { Link } from "react-router-dom";
import { flashDeals, bestSelling, exploreProducts } from "../data/mock";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const allProducts = [
    ...flashDeals,
    ...bestSelling,
    ...exploreProducts,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="border-b border-[#E5E2DC] pb-5 mb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#78716C] mb-1">
          Catalog
        </p>
        <h1 className="text-3xl font-medium tracking-tight text-[#171614]">
          All Products
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {allProducts.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className="block h-full">
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}
