import { useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  PlusSquare,
  Video,
  Handshake,
  MessagesSquare,
  Compass,
  ScrollText,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  TrendingUp,
  Users,
  Building2,
  BarChart3,
  Settings,
  BadgeCheck,
} from "lucide-react";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar } from "@/components/ui/Avatar";
import { clsx } from "@/lib/clsx";
import type { Role } from "@/types";

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  // FOUNDER ROUTES
  {
    to: "/founder",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["FOUNDER"],
  },
  {
    to: "/founder/create",
    label: "Create Business",
    icon: PlusSquare,
    roles: ["FOUNDER"],
  },
  {
    to: "/founder/pitch",
    label: "Pitch Upload",
    icon: Video,
    roles: ["FOUNDER"],
  },
  {
    to: "/founder/offers",
    label: "Received Offers",
    icon: Handshake,
    roles: ["FOUNDER"],
  },
  // INVESTOR ROUTES
  {
    to: "/investor",
    label: "Browse Businesses",
    icon: Compass,
    roles: ["INVESTOR"],
  },
  {
    to: "/investor/offers",
    label: "My Offers",
    icon: ScrollText,
    roles: ["INVESTOR"],
  },
  // SHARED
  {
    to: "/chat",
    label: "Messages",
    icon: MessagesSquare,
    roles: ["FOUNDER", "INVESTOR"],
  },
  // ADMIN ROUTES (Naye items yahan add kiye hain)
  { to: "/admin", label: "Overview", icon: LayoutDashboard, roles: ["ADMIN"] },
  {
    to: "/admin/approvals",
    label: "Approval Queue",
    icon: BadgeCheck,
    roles: ["ADMIN"],
  },
  {
    to: "/admin/users",
    label: "User Management",
    icon: Users,
    roles: ["ADMIN"],
  },
  {
    to: "/admin/businesses",
    label: "All Businesses",
    icon: Building2,
    roles: ["ADMIN"],
  },
  {
    to: "/admin/analytics",
    label: "Analytics",
    icon: BarChart3,
    roles: ["ADMIN"],
  },
  {
    to: "/admin/settings",
    label: "Settings",
    icon: Settings,
    roles: ["ADMIN"],
  },
];

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-glow">
        <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
      </div>
      <span
        className={clsx(
          "text-lg font-bold tracking-tight",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        Bharat<span className="text-primary-600">Invest</span>
      </span>
    </Link>
  );
}

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return null;

  const items = NAV_ITEMS.filter((item) => item.roles.includes(user.role));
  const active = items.find(
    (item) =>
      location.pathname === item.to ||
      (item.to !== `/${user.role.toLowerCase()}` &&
        location.pathname.startsWith(item.to) &&
        item.to !== "/"),
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 px-3 overflow-y-auto">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={
              item.to === "/founder" ||
              item.to === "/investor" ||
              item.to === "/admin"
            }
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-600 text-white shadow-sm"
                  : "text-navy-500 hover:bg-navy-100 hover:text-navy-900",
              )
            }
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-navy-100 p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <Avatar name={user.name} size="sm" src={user.avatarUrl} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-navy-900">
              {user.name}
            </p>
            <p className="truncate text-xs text-navy-400">
              {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-2 text-navy-400 transition-colors hover:bg-red-50 hover:text-red-600"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-navy-100 bg-white lg:block">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-950/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-2xl animate-slide-in">
            {sidebar}
          </aside>
        </div>
      )}

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-navy-100 bg-white/80 px-4 backdrop-blur-lg lg:pl-[17.5rem] lg:pr-8">
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg p-2 text-navy-500 hover:bg-navy-100 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-base font-semibold text-navy-900">
            {active?.label ?? "Dashboard"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {user.role !== "ADMIN" && (
            <Link
              to={user.role === "FOUNDER" ? "/founder" : "/investor"}
              className="hidden rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-600 transition-colors hover:border-primary-300 hover:text-primary-700 sm:block"
            >
              {user.role === "FOUNDER" ? "Founder" : "Investor"} workspace
            </Link>
          )}
          <div className="flex h-8 w-8 items-center justify-center">
            <Avatar name={user.name} size="sm" src={user.avatarUrl} />
          </div>
        </div>
      </header>

      <main className="p-4 pt-6 sm:p-6 lg:ml-64 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      {children}
      <PublicFooter />
    </div>
  );
}

export function PublicNavbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-navy-100/60 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          <a
            href="/#how-it-works"
            className="rounded-lg px-3 py-2 text-sm font-medium text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-900"
          >
            How it works
          </a>
          <a
            href="/#pitches"
            className="rounded-lg px-3 py-2 text-sm font-medium text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-900"
          >
            Live pitches
          </a>
          <a
            href="/#stats"
            className="rounded-lg px-3 py-2 text-sm font-medium text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-900"
          >
            Stats
          </a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link
              to={
                user.role === "FOUNDER"
                  ? "/founder"
                  : user.role === "ADMIN"
                    ? "/admin"
                    : "/investor"
              }
              className="text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-700 active:scale-[0.98]"
              >
                Get started
              </Link>
            </>
          )}
        </div>
        <button
          className="rounded-lg p-2 text-navy-600 hover:bg-navy-50 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-navy-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <Link
            to="/login"
            className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-navy-50"
            onClick={() => setOpen(false)}
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="mt-1 block rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Get started
          </Link>
        </div>
      )}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-navy-100 bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Logo dark />
            <p className="mt-3 text-sm leading-relaxed text-navy-300">
              India's bussiness funding platform connecting visionary founders
              with serious investors. Built for Bharat's next decade of growth.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-white">Platform</p>
              <ul className="mt-3 space-y-2 text-sm text-navy-300">
                <li>
                  <a href="/#how-it-works" className="hover:text-white">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="/#pitches" className="hover:text-white">
                    Live pitches
                  </a>
                </li>
                <li>
                  <a href="/#stats" className="hover:text-white">
                    Platform stats
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">For</p>
              <ul className="mt-3 space-y-2 text-sm text-navy-300">
                <li>
                  <Link to="/register" className="hover:text-white">
                    Founders
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white">
                    Investors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Account</p>
              <ul className="mt-3 space-y-2 text-sm text-navy-300">
                <li>
                  <Link to="/login" className="hover:text-white">
                    Log in
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white">
                    Create account
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-navy-800 pt-6 text-xs text-navy-400">
          © 2026 BharatInvest Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function LogoMark() {
  return <Logo />;
}
