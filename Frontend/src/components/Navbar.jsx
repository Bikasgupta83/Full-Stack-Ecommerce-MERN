import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  User,
  Search,
  Settings,
  Package,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartItemCount } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = getCartItemCount();
  const wishlistCount = wishlist.length;

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/explore?search=${encodeURIComponent(trimmed)}`);
      setMobileOpen(false);
    } else {
      navigate("/explore");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors duration-150 ${
      isActive
        ? "text-[#171614] font-medium"
        : "text-[#57534E] hover:text-[#171614]"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile trigger + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-1.5 -ml-1.5 text-[#171614] hover:bg-[#F2F0EC] rounded-md transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/"
            className="text-xl sm:text-2xl font-bold tracking-tight text-[#171614] flex items-baseline"
          >
            Exclusive
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C2410C] ml-0.5 mb-0.5" />
          </Link>
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          )}
        </nav>

        {/* Right: Search + Utility Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <form onSubmit={handleSearch} className="hidden md:block relative mr-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C] pointer-events-none" />
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-48 lg:w-56 xl:w-64 bg-[#F2F0EC] border border-transparent focus:bg-white focus:border-[#171614] rounded-md pl-9 pr-3 py-1.5 text-sm text-[#171614] placeholder:text-[#78716C] focus:outline-none transition-colors"
            />
          </form>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 text-[#171614] hover:bg-[#F2F0EC] rounded-md transition-colors"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#171614] text-[#FAF9F7] text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative p-2 text-[#171614] hover:bg-[#F2F0EC] rounded-md transition-colors"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#C2410C] text-white text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Account menu"
              className={`p-2 rounded-md transition-colors flex items-center gap-2 ${
                menuOpen ? "bg-[#F2F0EC] text-[#171614]" : "text-[#171614] hover:bg-[#F2F0EC]"
              }`}
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E5E2DC] rounded-lg shadow-popover py-1.5 z-50">
                {isAuthenticated ? (
                  <>
                    <div className="px-4 py-2.5 border-b border-[#E5E2DC]">
                      <p className="text-sm font-medium text-[#171614] truncate">
                        {user?.name}
                      </p>
                      <p className="text-xs text-[#78716C] truncate mt-0.5">
                        {user?.email}
                      </p>
                    </div>
                    <div className="py-1">
                      {user?.role === "admin" && (
                        <NavLink
                          to="/admin"
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#171614] hover:bg-[#F2F0EC] transition-colors"
                        >
                          <Settings className="h-4 w-4 text-[#57534E]" strokeWidth={1.75} />
                          Admin dashboard
                        </NavLink>
                      )}
                      <NavLink
                        to="/orders"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#171614] hover:bg-[#F2F0EC] transition-colors"
                      >
                        <Package className="h-4 w-4 text-[#57534E]" strokeWidth={1.75} />
                        My orders
                      </NavLink>
                      <NavLink
                        to="/wishlist"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#171614] hover:bg-[#F2F0EC] transition-colors"
                      >
                        <Heart className="h-4 w-4 text-[#57534E]" strokeWidth={1.75} />
                        Saved items
                      </NavLink>
                    </div>
                    <div className="border-t border-[#E5E2DC] pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-[#991B1B] hover:bg-[#FEF2F2] transition-colors"
                      >
                        <LogOut className="h-4 w-4" strokeWidth={1.75} />
                        Sign out
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="p-2 space-y-1">
                    <Link
                      to="/login"
                      className="block w-full text-center btn-primary py-2 text-sm"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/signup"
                      className="block w-full text-center btn-secondary py-2 text-sm"
                    >
                      Create account
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E2DC] bg-[#FAF9F7] px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative md:hidden">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C] pointer-events-none" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-9"
            />
          </form>
          <nav className="flex flex-col space-y-1">
            {[
              { label: "Home", to: "/" },
              { label: "Shop", to: "/explore" },
              { label: "About", to: "/about" },
              { label: "Contact", to: "/contact" },
              ...(isAuthenticated ? [{ label: "My orders", to: "/orders" }] : []),
              ...(user?.role === "admin" ? [{ label: "Admin dashboard", to: "/admin" }] : []),
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-[#F2F0EC] text-[#171614] font-medium"
                      : "text-[#57534E] hover:bg-[#F2F0EC] hover:text-[#171614]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
