import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Wishlist from "../pages/Wishlist";
import Cart from "../pages/Cart";
import Product from "../pages/Product";
import ProductDetailPage from "../pages/ProductDetailPage";
import Explore from "../pages/Explore";
import AdminDashboard from "../pages/AdminDashboard";
import MyOrders from "../pages/MyOrders";
import CheckoutPage from "../pages/CheckoutPage";

// Components
import DiscountBar from "../components/DiscountBar";
import ScrollToTop from "../components/ScrollToTop";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-[#C2410C] mb-3">
        Error 404
      </p>
      <h1 className="text-4xl sm:text-5xl font-serif text-[#171614] mb-4">
        Page not found
      </h1>
      <p className="text-[#57534E] text-sm sm:text-base max-w-md mx-auto mb-8">
        The page you are looking for might have been moved or no longer exists.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
        <Link to="/explore" className="btn-secondary">
          Browse catalog
        </Link>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171614]">
        <DiscountBar />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<Product />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default AppRoutes;
