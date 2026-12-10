import { Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import type { Role } from "@/types";
import LandingPage from "@/pages/LandingPage";
import { LoginPage, RegisterPage } from "@/pages/AuthPages";
import FounderDashboard from "@/pages/founder/FounderDashboard";
import CreateBusinessPage from "@/pages/founder/CreateBusinessPage";
import PitchUploadPage from "@/pages/founder/PitchUploadPage";
import FounderOffersPage from "@/pages/founder/FounderOffersPage";
import InvestorBrowsePage from "@/pages/investor/InvestorBrowsePage";
import BusinessDetailPage from "@/pages/investor/BusinessDetailPage";
import MyOffersPage from "@/pages/investor/MyOffersPage";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ChatPage from "@/pages/ChatPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 30_000 },
  },
});

const homeForRole: Record<Role, string> = {
  FOUNDER: "/founder",
  INVESTOR: "/investor",
  ADMIN: "/admin",
};

function ProtectedRoute({
  roles,
  children,
}: {
  roles: Role[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role))
    return <Navigate to={homeForRole[user.role]} replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* --- FOUNDER ROUTES --- */}
        <Route
          element={
            <ProtectedRoute roles={["FOUNDER"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/founder" element={<FounderDashboard />} />
          <Route path="/founder/create" element={<CreateBusinessPage />} />
          <Route path="/founder/pitch" element={<PitchUploadPage />} />
          <Route path="/founder/offers" element={<FounderOffersPage />} />
        </Route>

        {/* --- INVESTOR ROUTES --- */}
        <Route
          element={
            <ProtectedRoute roles={["INVESTOR"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/investor" element={<InvestorBrowsePage />} />
          <Route
            path="/investor/business/:id"
            element={<BusinessDetailPage />}
          />
          <Route path="/investor/offers" element={<MyOffersPage />} />
        </Route>

        {/* --- ADMIN ROUTES --- */}
        <Route
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Route>

        {/* --- SHARED ROUTES (Chat for both Founder & Investor) --- */}
        <Route
          element={
            <ProtectedRoute roles={["FOUNDER", "INVESTOR"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/chat" element={<ChatPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </QueryClientProvider>
  );
}
