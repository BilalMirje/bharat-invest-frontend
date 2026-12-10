import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Ban,
  BadgeCheck,
  Building2,
  Check,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import * as apiClient from "@/api";
import { useAdminStats, useAllUsers, useBusinesses } from "@/hooks/useQueries";
import { KpiCard } from "@/components/ui/KpiCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { RoleBadge, StatusBadge, ScoreBadge } from "@/components/ui/Badge";
import { KpiSkeleton, RowSkeleton, EmptyState } from "@/components/ui/Feedback";
import { Modal } from "@/components/ui/Modal";
import { formatCurrency, formatDate, initials } from "@/lib/format";
import { clsx } from "@/lib/clsx";
import type { Business } from "@/types";

export default function AdminDashboard() {
  const location = useLocation();
  const path = location.pathname;

  // URL ke hisaab se section decide karo
  let activeSection = "overview";
  if (path.includes("/approvals")) activeSection = "approval";
  else if (path.includes("/users")) activeSection = "users";
  else if (path.includes("/businesses")) activeSection = "businesses";
  else if (path.includes("/analytics")) activeSection = "analytics";
  else if (path.includes("/settings")) activeSection = "settings";

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-300">
      {activeSection === "overview" && <OverviewSection />}
      {activeSection === "approval" && <ApprovalQueue />}
      {activeSection === "users" && <UserManagement />}
      {activeSection === "businesses" && <AllBusinesses />}
      {activeSection === "analytics" && <PlatformAnalytics />}
      {activeSection === "settings" && <PlatformSettings />}
    </div>
  );
}

// ==========================================
// SECTION 1: OVERVIEW
// ==========================================
function OverviewSection() {
  const stats = useAdminStats();
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">
          Platform overview
        </h2>
        <p className="mt-1 text-sm text-navy-400">
          Monitor users, approvals and listed businesses across BharatInvest.
        </p>
      </div>
      {stats.isLoading ? (
        <KpiSkeleton />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <KpiCard
            label="Total Users"
            value={String(stats.data?.totalUsers ?? 0)}
            icon={Users}
          />
          <KpiCard
            label="Founders"
            value={String(stats.data?.totalFounders ?? 0)}
            icon={Building2}
            iconBg="bg-primary-50 text-primary-600"
          />
          <KpiCard
            label="Investors"
            value={String(stats.data?.totalInvestors ?? 0)}
            icon={ShieldCheck}
            iconBg="bg-teal-50 text-teal-600"
          />
          <KpiCard
            label="Live Businesses"
            value={String(stats.data?.liveBusinesses ?? 0)}
            icon={Video}
            iconBg="bg-emerald-50 text-emerald-600"
          />
          <KpiCard
            label="Pending Approvals"
            value={String(stats.data?.pendingApprovals ?? 0)}
            icon={BadgeCheck}
            iconBg="bg-amber-50 text-amber-600"
          />
        </div>
      )}
    </div>
  );
}

// ==========================================
// SECTION 2: APPROVAL QUEUE
// ==========================================
function ApprovalQueue() {
  const queryClient = useQueryClient();
  const pending = useBusinesses({ status: ["PENDING"] });
  const [rejecting, setRejecting] = useState<Business | null>(null);

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "LIVE" | "REJECTED" }) =>
      apiClient.setBusinessStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      setRejecting(null);
    },
  });

  if (pending.isLoading) return <RowSkeleton rows={3} />;
  const list = pending.data ?? [];

  if (list.length === 0) {
    return (
      <EmptyState
        icon={<BadgeCheck className="h-6 w-6" />}
        title="Approval queue is clear"
        description="New business submissions will appear here for review."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">
          Approval Queue
        </h2>
        <p className="mt-1 text-sm text-navy-400">
          Review newly submitted businesses before they go live.
        </p>
      </div>
      {list.map((b) => (
        <div
          key={b.id}
          className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 font-bold text-primary-600">
                {initials(b.name)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-navy-900">{b.name}</h4>
                  <StatusBadge status={b.status} />
                  <ScoreBadge score={b.aiScore} />
                </div>
                <p className="mt-0.5 text-xs text-navy-400">
                  {b.category} · {b.location} · by {b.founderName} ·{" "}
                  {formatDate(b.createdAt)}
                </p>
                <p className="mt-2 max-w-2xl text-sm text-navy-500">
                  {b.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-lg bg-navy-50 px-2.5 py-1 font-semibold text-navy-900">
                    Ask {formatCurrency(b.askAmount)}
                  </span>
                  <span className="rounded-lg bg-navy-50 px-2.5 py-1 font-semibold text-navy-900">
                    Equity {b.equity}%
                  </span>
                  <span className="rounded-lg bg-navy-50 px-2.5 py-1 font-semibold text-navy-900">
                    Rev ₹{(b.monthlyRevenue / 100000).toFixed(1)}L/mo
                  </span>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button
                variant="success"
                size="sm"
                loading={setStatus.isPending}
                onClick={() => setStatus.mutate({ id: b.id, status: "LIVE" })}
              >
                <Check className="h-3.5 w-3.5" /> Approve
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:bg-red-50"
                onClick={() => setRejecting(b)}
              >
                <X className="h-3.5 w-3.5" /> Reject
              </Button>
            </div>
          </div>
        </div>
      ))}

      <Modal
        open={!!rejecting}
        onClose={() => setRejecting(null)}
        title={`Reject ${rejecting?.name}?`}
        subtitle="The founder will be notified with the reason below."
        footer={
          <>
            <Button variant="outline" onClick={() => setRejecting(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={setStatus.isPending}
              onClick={() =>
                rejecting &&
                setStatus.mutate({ id: rejecting.id, status: "REJECTED" })
              }
            >
              Reject business
            </Button>
          </>
        }
      >
        <p className="text-sm text-navy-500">
          Rejected businesses stay visible to the founder so they can fix issues
          and resubmit.
        </p>
      </Modal>
    </div>
  );
}

// ==========================================
// SECTION 3: USER MANAGEMENT
// ==========================================
function UserManagement() {
  const users = useAllUsers();
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();

  const flag = useMutation({
    mutationFn: ({
      id,
      patch,
    }: {
      id: string;
      patch: { verified?: boolean; banned?: boolean };
    }) => apiClient.setUserFlag(id, patch),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  const list = (users.data ?? []).filter((u) => {
    const q = search.toLowerCase();
    const matches =
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    return matches && u.role !== "ADMIN";
  });

  if (users.isLoading) return <RowSkeleton rows={6} />;

  return (
    <div className="space-y-4">
      <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">
            User Management
          </h2>
          <p className="mt-1 text-sm text-navy-400">
            Manage founders and investors on the platform.
          </p>
        </div>
        <div className="w-full sm:max-w-xs">
          <Input
            placeholder="Search users..."
            icon={<Search className="h-4 w-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No users found"
          description="Try a different search term."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-400">
                  <th className="px-6 py-3.5 font-semibold">User</th>
                  <th className="px-6 py-3.5 font-semibold">Role</th>
                  <th className="px-6 py-3.5 font-semibold">Joined</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-50">
                {list.map((u) => (
                  <tr
                    key={u.id}
                    className={clsx(
                      "transition-colors hover:bg-navy-50/40",
                      u.banned && "opacity-50",
                    )}
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-navy-900">{u.name}</p>
                      <p className="text-xs text-navy-400">{u.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <RoleBadge role={u.role} />
                    </td>
                    <td className="px-6 py-4 text-navy-400">
                      {formatDate(u.joinedAt)}
                    </td>
                    <td className="px-6 py-4">
                      {u.banned ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 ring-1 ring-inset ring-red-200">
                          Banned
                        </span>
                      ) : u.verified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                          Unverified
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={u.banned}
                          onClick={() =>
                            flag.mutate({
                              id: u.id,
                              patch: { verified: !u.verified },
                            })
                          }
                        >
                          <BadgeCheck className="h-3.5 w-3.5" />{" "}
                          {u.verified ? "Unverify" : "Verify"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className={
                            u.banned
                              ? "text-emerald-600 hover:bg-emerald-50"
                              : "text-red-600 hover:bg-red-50"
                          }
                          onClick={() =>
                            flag.mutate({
                              id: u.id,
                              patch: { banned: !u.banned },
                            })
                          }
                        >
                          {u.banned ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> Unban
                            </>
                          ) : (
                            <>
                              <Ban className="h-3.5 w-3.5" /> Ban
                            </>
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// SECTION 4: ALL BUSINESSES
// ==========================================
function AllBusinesses() {
  const all = useBusinesses({});
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState<Business | null>(null);
  const [search, setSearch] = useState("");

  const remove = useMutation({
    mutationFn: (id: string) => apiClient.deleteBusiness(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      setDeleting(null);
    },
  });

  if (all.isLoading) return <RowSkeleton rows={6} />;
  const list = (all.data ?? []).filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <div className="mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">
            All Businesses
          </h2>
          <p className="mt-1 text-sm text-navy-400">
            View and manage every business on the platform.
          </p>
        </div>
        <div className="w-full sm:max-w-xs">
          <Input
            placeholder="Search businesses..."
            icon={<Search className="h-4 w-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-6 w-6" />}
          title="No businesses found"
          description="Try a different search term."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-400">
                  <th className="px-6 py-3.5 font-semibold">Business</th>
                  <th className="px-6 py-3.5 font-semibold">Founder</th>
                  <th className="px-6 py-3.5 font-semibold">Ask</th>
                  <th className="px-6 py-3.5 font-semibold">AI Score</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-50">
                {list.map((b) => (
                  <tr
                    key={b.id}
                    className="transition-colors hover:bg-navy-50/40"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-navy-900">{b.name}</p>
                      <p className="text-xs text-navy-400">
                        {b.category} · {b.location}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-navy-600">{b.founderName}</td>
                    <td className="px-6 py-4 font-semibold tabular-nums text-navy-900">
                      {formatCurrency(b.askAmount, true)} / {b.equity}%
                    </td>
                    <td className="px-6 py-4">
                      <ScoreBadge score={b.aiScore} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:bg-red-50"
                        onClick={() => setDeleting(b)}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title={`Delete ${deleting?.name}?`}
        subtitle="This permanently removes the business listing."
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={remove.isPending}
              onClick={() => deleting && remove.mutate(deleting.id)}
            >
              <Trash2 className="h-4 w-4" /> Delete permanently
            </Button>
          </>
        }
      >
        <p className="text-sm text-navy-500">
          Deleting removes the listing for all investors. Related offers will
          lose their business context. This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

// ==========================================
// SECTION 5: PLATFORM ANALYTICS
// ==========================================
function PlatformAnalytics() {
  const growthData = [
    { name: "Jan", users: 400, businesses: 24 },
    { name: "Feb", users: 600, businesses: 35 },
    { name: "Mar", users: 900, businesses: 52 },
    { name: "Apr", users: 1400, businesses: 78 },
    { name: "May", users: 2100, businesses: 110 },
    { name: "Jun", users: 2800, businesses: 145 },
  ];

  const categoryData = [
    { name: "Tech", value: 45 },
    { name: "Food", value: 25 },
    { name: "Health", value: 20 },
    { name: "Finance", value: 10 },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">
          Platform Analytics
        </h2>
        <p className="mt-1 text-sm text-navy-400">
          Insights on user growth and category distribution.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
          <h3 className="text-sm font-semibold text-navy-900 mb-4">
            User & Business Growth (6 Months)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={growthData}
                margin={{ top: 5, right: 10, bottom: 5, left: -20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  type="monotone"
                  name="Total Users"
                  dataKey="users"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  name="Businesses"
                  dataKey="businesses"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
          <h3 className="text-sm font-semibold text-navy-900 mb-4">
            Business by Category
          </h3>
          <div className="h-72 w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SECTION 6: SETTINGS
// ==========================================
function PlatformSettings() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-navy-900">
          Platform Settings
        </h2>
        <p className="mt-1 text-sm text-navy-400">
          Configure global platform variables.
        </p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-navy-100 bg-white p-6 shadow-card space-y-6">
        <div>
          <label className="block text-sm font-medium text-navy-900 mb-2">
            Platform Name
          </label>
          <Input defaultValue="BharatInvest" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900 mb-2">
            Support Email
          </label>
          <Input defaultValue="support@bharatinvest.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy-900 mb-2">
            Auto-Approve Investors
          </label>
          <select className="flex h-10 w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>No (Manual Review)</option>
            <option>Yes (Auto-Approve)</option>
          </select>
        </div>
        <Button className="mt-4">Save Settings</Button>
      </div>
    </div>
  );
}
