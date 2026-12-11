import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  TrendingUp,
  Mail,
  Lock,
  User as UserIcon,
  Building2,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import type { Role } from "@/types";
import { clsx } from "@/lib/clsx";

function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy-950 lg:block">
        <div
          className="absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-primary-600/25 blur-[130px]"
          aria-hidden
        />
        <div
          className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-teal-500/15 blur-[110px]"
          aria-hidden
        />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-white">
              Bharat<span className="text-primary-400">Invest</span>
            </span>
          </Link>
          <div>
            <h2 className="max-w-md text-3xl font-bold leading-snug text-white">
              Join 12,000+ founders and 2,800+ verified investors building
              India's future.
            </h2>
            <div className="mt-8 space-y-4">
              {[
                "₹412 Cr+ raised on the platform",
                "AI-powered pitch feedback in minutes",
                "Direct founder-to-investor messaging",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 text-sm text-navy-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  {point}
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-navy-400">
            © 2025 BharatInvest Technologies Pvt. Ltd.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-slate-50 px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-2.5 lg:hidden"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-navy-900">
              Bharat<span className="text-primary-600">Invest</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-navy-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-navy-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = (location.state as { from?: string })?.from;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(
        from ??
          (user.role === "FOUNDER"
            ? "/founder"
            : user.role === "ADMIN"
              ? "/admin"
              : "/investor"),
        { replace: true },
      );
    } catch {
      setError("Unable to sign in. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your BharatInvest account."
    >
      <form onSubmit={submit} className="space-y-5">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}
        <Input
          label="Email address"
          type="email"
          required
          placeholder="you@company.in"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          required
          placeholder="••••••••"
          icon={<Lock className="h-4 w-4" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Sign in <ArrowRight className="h-4 w-4" />
        </Button>
        <p className="text-center text-sm text-navy-400">
          New to BharatInvest?{" "}
          <Link
            to="/register"
            className="font-semibold text-primary-600 hover:text-primary-700"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("FOUNDER");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password, role);
      navigate(role === "FOUNDER" ? "/founder" : "/investor", {
        replace: true,
      });
    } catch {
      setError("Unable to create your account. Try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join as a founder or investor — it takes under a minute."
    >
      <form onSubmit={submit} className="space-y-5">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("FOUNDER")}
            className={clsx(
              "flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition-all",
              role === "FOUNDER"
                ? "border-primary-600 bg-primary-50 text-primary-700 shadow-sm"
                : "border-navy-200 bg-white text-navy-500 hover:border-navy-300",
            )}
          >
            <Building2 className="h-6 w-6" />
            <span className="text-sm font-semibold">I'm a Founder</span>
            <span className="text-[11px] leading-snug opacity-75">
              Raise funding for my startup
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRole("INVESTOR")}
            className={clsx(
              "flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition-all",
              role === "INVESTOR"
                ? "border-teal-600 bg-teal-50 text-teal-700 shadow-sm"
                : "border-navy-200 bg-white text-navy-500 hover:border-navy-300",
            )}
          >
            <Briefcase className="h-6 w-6" />
            <span className="text-sm font-semibold">I'm an Investor</span>
            <span className="text-[11px] leading-snug opacity-75">
              Discover and fund startups
            </span>
          </button>
        </div>
        <Input
          label="Full name"
          required
          placeholder="Priya Sharma"
          icon={<UserIcon className="h-4 w-4" />}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Email address"
          type="email"
          required
          placeholder="you@company.in"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          required
          minLength={8}
          placeholder="Minimum 8 characters"
          hint="min. 8 characters"
          icon={<Lock className="h-4 w-4" />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Create account <ArrowRight className="h-4 w-4" />
        </Button>
        <p className="text-center text-sm text-navy-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary-600 hover:text-primary-700"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
