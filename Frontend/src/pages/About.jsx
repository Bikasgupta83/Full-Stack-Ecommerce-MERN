import { Link } from "react-router-dom";
import { Truck, Headphones, ShieldCheck, ArrowRight } from "lucide-react";

const stats = [
  { value: "45k+", label: "Active customers" },
  { value: "300+", label: "Partner brands" },
  { value: "99.2%", label: "On-time delivery" },
  { value: "30-day", label: "Return window" },
];

const values = [
  {
    title: "Curated, not cluttered",
    body: "Instead of listing ten thousand generic clones, we stock hardware and accessories we would actually put on our own desks.",
  },
  {
    title: "Transparent pricing",
    body: "No inflated fake markups or surprise checkout fees. Seasonal discounts are clearly marked alongside real list prices.",
  },
  {
    title: "Support that reads",
    body: "Every email goes directly to a real specialist who can help you choose specs, track a shipment, or process a replacement fast.",
  },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16 sm:space-y-20">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs text-[#78716C]">
            <Link to="/" className="hover:text-[#171614]">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[#171614]">About</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#171614] leading-[1.08]">
            Built around the things you use{" "}
            <span className="font-serif italic font-normal text-[#57534E]">
              every day.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg">
            ApnaStore started with a simple frustration: buying electronics online felt noisy, bloated, and untrustworthy. We set out to build a calmer storefront focused on dependable phones, laptops, cameras, audio gear, and gaming tools.
          </p>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg">
            Every product ships directly from inspected inventory with clear warranty terms, straightforward returns, and responsive customer care.
          </p>
          <div className="pt-2">
            <Link to="/explore" className="btn-primary">
              Browse the catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F2F0EC] border border-[#E5E2DC]">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop"
              alt="Clean modern workspace"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 border border-[#E5E2DC] rounded-lg bg-white divide-y md:divide-y-0 md:divide-x divide-[#E5E2DC] overflow-hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="p-7 sm:p-8">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#171614] tabular-nums">
              {stat.value}
            </div>
            <div className="text-xs uppercase tracking-wider text-[#78716C] mt-1.5">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Principles */}
      <section className="space-y-8">
        <div className="border-b border-[#E5E2DC] pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C] mb-1">
            How we operate
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#171614]">
            What matters to us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="bg-white border border-[#E5E2DC] rounded-lg p-7 space-y-3"
            >
              <span className="font-mono text-xs text-[#C2410C]">0{i + 1}</span>
              <h3 className="text-lg font-medium text-[#171614]">{v.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service strip */}
      <section className="border-t border-b border-[#E5E2DC] py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-[#E5E2DC]">
          <div className="flex items-start gap-4 md:pr-8">
            <Truck className="h-5 w-5 text-[#171614] flex-shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="text-sm font-semibold text-[#171614] mb-1">
                Free Express Delivery
              </h3>
              <p className="text-sm text-[#57534E]">
                Complimentary shipping on every order over $140.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 md:px-8">
            <Headphones className="h-5 w-5 text-[#171614] flex-shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="text-sm font-semibold text-[#171614] mb-1">
                Dedicated Support
              </h3>
              <p className="text-sm text-[#57534E]">
                Direct help from product specialists whenever you need it.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 md:pl-8">
            <ShieldCheck className="h-5 w-5 text-[#171614] flex-shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <h3 className="text-sm font-semibold text-[#171614] mb-1">
                30-Day Money Back
              </h3>
              <p className="text-sm text-[#57534E]">
                Simple returns and 1-year hardware warranty protection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
