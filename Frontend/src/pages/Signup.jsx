import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await signup(name, email, password);
    setLoading(false);
    if (result.success) {
      navigate("/");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
        {/* Left: Editorial Photo */}
        <div className="hidden lg:flex lg:col-span-6 relative bg-[#171614] min-h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=1000&q=85&auto=format&fit=crop"
            alt="Minimal everyday devices"
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/90 via-[#171614]/35 to-transparent" />
          <div className="relative z-10 mt-auto p-10 text-[#FAF9F7] space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D6D3D1]">
              Join ApnaStore
            </p>
            <h2 className="text-3xl font-serif leading-tight">
              Fewer distractions, better gear.
            </h2>
            <p className="text-sm text-[#D6D3D1] max-w-sm leading-relaxed">
              Create an account for faster checkout, order tracking, and saved wishlists across devices.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-6 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto">
            <div className="mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C] mb-2">
                New account
              </p>
              <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
                Create account
              </h1>
              <p className="text-sm text-[#57534E] mt-1.5">
                Start shopping in under a minute.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="field-label">
                  Full name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="input-field py-3"
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="field-label">
                  Email address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field py-3"
                />
              </div>

              <div>
                <label htmlFor="signup-password" className="field-label">
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="input-field py-3"
                />
                <p className="text-[11px] text-[#78716C] mt-1.5">
                  Use at least 6 characters.
                </p>
              </div>

              <label className="flex items-start gap-2.5 pt-1 text-xs text-[#57534E] cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 accent-[#171614] rounded"
                />
                <span>
                  I agree to receive transactional order updates and acknowledge the store policies.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-11 mt-2"
              >
                {loading ? "Creating account..." : "Create account"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#E5E2DC] text-center text-sm text-[#57534E]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-[#171614] underline underline-offset-4 hover:text-[#C2410C] transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
