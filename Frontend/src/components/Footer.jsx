import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "react-toastify";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed. Check your inbox for 10% off your first order.");
    setEmail("");
  };

  return (
    <footer className="bg-[#171614] text-[#FAF9F7] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-flex items-baseline text-2xl font-bold tracking-tight text-[#FAF9F7]"
            >
              ApnaStore
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C2410C] ml-0.5 mb-0.5" />
            </Link>
            <p className="text-sm text-[#A8A29E] max-w-xs leading-relaxed">
              Thoughtfully selected electronics, audio gear, and everyday tools — built for people who care about what they buy.
            </p>
            <form onSubmit={handleSubscribe} className="max-w-sm">
              <label className="block text-xs uppercase tracking-wider text-[#A8A29E] mb-2">
                Newsletter — 10% off first order
              </label>
              <div className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-[#262420] border border-[#3A3732] border-r-0 rounded-l-md px-3.5 py-2.5 text-sm text-[#FAF9F7] placeholder:text-[#78716C] focus:outline-none focus:border-[#FAF9F7]/60"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="bg-[#FAF9F7] text-[#171614] px-4 py-2.5 rounded-r-md hover:bg-[#E5E2DC] transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#A8A29E] mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]">
              <li>
                <Link to="/explore" className="hover:text-white transition-colors">
                  All products
                </Link>
              </li>
              <li>
                <Link to="/explore?category=phones" className="hover:text-white transition-colors">
                  Phones
                </Link>
              </li>
              <li>
                <Link to="/explore?category=computers" className="hover:text-white transition-colors">
                  Computers
                </Link>
              </li>
              <li>
                <Link to="/explore?category=headphones" className="hover:text-white transition-colors">
                  Audio
                </Link>
              </li>
              <li>
                <Link to="/explore?category=gaming" className="hover:text-white transition-colors">
                  Gaming
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#A8A29E] mb-4">
              Account
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition-colors">
                  Create account
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition-colors">
                  My orders
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#A8A29E] mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; help
                </Link>
              </li>
              <li className="text-[#A8A29E] pt-1 leading-relaxed text-xs">
                4th Floor, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038, India
              </li>
              <li className="text-[#A8A29E]">support@apnastore.in</li>
              <li className="text-[#A8A29E] font-mono text-xs">+91 80 4123 5678</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2E2C28] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>&copy; {new Date().getFullYear()} ApnaStore. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Pan-India delivery</span>
            <span>30-day returns</span>
            <span>1-year warranty</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
