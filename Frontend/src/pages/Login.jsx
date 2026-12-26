import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      navigate("/");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E5E2DC] rounded-lg overflow-hidden">
        {/* Left: Editorial Photo */}
        <div className="hidden lg:flex lg:col-span-6 relative bg-[#171614] min-h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&q=85&auto=format&fit=crop"
            alt="Minimal desk workspace"
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/90 via-[#171614]/35 to-transparent" />
          <div className="relative z-10 mt-auto p-10 text-[#FAF9F7] space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D6D3D1]">
              Member Access
            </p>
            <h2 className="text-3xl font-serif leading-tight">
              Pick up where you left off.
            </h2>
            <p className="text-sm text-[#D6D3D1] max-w-sm leading-relaxed">
              Manage orders, check delivery status, and access your saved hardware from one account.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-6 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto">
            <div className="mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C] mb-2">
                Welcome back
              </p>
              <h1 className="text-3xl font-medium tracking-[-0.025em] text-[#171614]">
                Sign in
              </h1>
              <p className="text-sm text-[#57534E] mt-1.5">
                Enter your email and password to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="field-label">
                  Email address
                </label>
                <input
                  id="login-email"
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
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-password" className="field-label mb-0">
                    Password
                  </label>
                  <Link
                    to="/contact"
                    className="text-xs text-[#78716C] hover:text-[#171614] transition-colors"
                  >
                    Need help?
                  </Link>
                </div>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-field py-3"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-11 mt-2"
              >
                {loading ? "Signing in..." : "Sign in"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#E5E2DC] text-center text-sm text-[#57534E]">
              Don&apos;t have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-[#171614] underline underline-offset-4 hover:text-[#C2410C] transition-colors"
              >
                Create one
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
