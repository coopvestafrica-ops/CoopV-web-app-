import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuth } from "./_core/hooks/useAuth";
import DashboardLayout from "./components/DashboardLayout";
import { Loader2 } from "lucide-react";

// Import pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import WalletPage from "./pages/Wallet";
import LoansPage from "./pages/Loans";
import GuarantorPage from "./pages/Guarantor";
import InvestmentsPage from "./pages/Investments";
import ReferralsPage from "./pages/Referrals";
import SupportPage from "./pages/Support";
import KycPage from "./pages/Kyc";
import ProfilePage from "./pages/Profile";
import RegisterPage from "./pages/Register";
import OnboardingPage from "./pages/Onboarding";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <NotFound />;
  }

  return <Component />;
}

function Router() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/register"} component={RegisterPage} />
      <Route path={"/onboarding"} component={OnboardingPage} />
      
      {/* Protected routes wrapped in DashboardLayout */}
      {isAuthenticated && (
        <>
          <Route path={"/dashboard"}>
            {() => (
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/wallet"}>
            {() => (
              <DashboardLayout>
                <WalletPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/loans"}>
            {() => (
              <DashboardLayout>
                <LoansPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/guarantor"}>
            {() => (
              <DashboardLayout>
                <GuarantorPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/investments"}>
            {() => (
              <DashboardLayout>
                <InvestmentsPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/referrals"}>
            {() => (
              <DashboardLayout>
                <ReferralsPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/support"}>
            {() => (
              <DashboardLayout>
                <SupportPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/kyc"}>
            {() => (
              <DashboardLayout>
                <KycPage />
              </DashboardLayout>
            )}
          </Route>
          <Route path={"/profile"}>
            {() => (
              <DashboardLayout>
                <ProfilePage />
              </DashboardLayout>
            )}
          </Route>
        </>
      )}

      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
