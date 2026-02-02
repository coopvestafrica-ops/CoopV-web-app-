import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, ArrowRight, Wallet, Zap, Users, TrendingUp, Lock, Smartphone } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <nav className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-green-600">Coopvest Africa</h1>
            <div className="flex items-center gap-4">
              <span className="text-slate-700">Welcome, {user?.email}</span>
              <Button onClick={() => setLocation("/dashboard")} className="bg-green-600 hover:bg-green-700">
                Go to Dashboard
              </Button>
              <Button onClick={logout} variant="outline">
                Logout
              </Button>
            </div>
          </div>
        </nav>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-green-600">Coopvest Africa</h1>
          <div className="flex gap-3">
            <Button onClick={() => setLocation("/register")} variant="outline">
              Create Account
            </Button>
            <Button onClick={() => window.location.href = getLoginUrl()} className="bg-green-600 hover:bg-green-700">
              Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-slate-900 mb-6">
              Save, Borrow, Invest <span className="text-green-600">Together</span>
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Join thousands of members building wealth through cooperation. Coopvest Africa is a national cooperative platform for salaried workers in African markets.
            </p>
            <div className="flex gap-4">
              <Button onClick={() => setLocation("/register")} size="lg" className="bg-green-600 hover:bg-green-700">
                Get Started <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button onClick={() => window.location.href = getLoginUrl()} size="lg" variant="outline">
                Login to Account
              </Button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-lg p-8 flex items-center justify-center min-h-96">
            <Smartphone className="w-32 h-32 text-green-600 opacity-50" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wallet className="w-12 h-12 text-blue-600" />,
                title: "Wallet Management",
                description: "Track balance, contributions, and transaction history in one place",
              },
              {
                icon: <Zap className="w-12 h-12 text-orange-600" />,
                title: "Easy Loans",
                description: "Apply for loans with a simple three-guarantor verification system",
              },
              {
                icon: <Users className="w-12 h-12 text-purple-600" />,
                title: "Guarantor System",
                description: "Peer accountability with QR-based verification",
              },
              {
                icon: <TrendingUp className="w-12 h-12 text-green-600" />,
                title: "Investments",
                description: "Participate in cooperative investment projects",
              },
              {
                icon: <Lock className="w-12 h-12 text-red-600" />,
                title: "Secure",
                description: "Industry-leading security with AES-256 encryption",
              },
              {
                icon: <Smartphone className="w-12 h-12 text-indigo-600" />,
                title: "Mobile Ready",
                description: "Works seamlessly on all devices and networks",
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "1", title: "Register", description: "Create your account with personal and employment details" },
              { number: "2", title: "Verify", description: "Complete KYC verification with ID and selfie" },
              { number: "3", title: "Save", description: "Make monthly contributions to build your savings" },
              { number: "4", title: "Borrow", description: "Apply for loans backed by your peers" },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">Join the Coopvest Africa community and start building wealth today</p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setLocation("/register")} size="lg" className="bg-white text-green-600 hover:bg-slate-100">
              Create Account <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button onClick={() => window.location.href = getLoginUrl()} size="lg" variant="outline" className="border-white text-white hover:bg-green-700">
              Login
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Coopvest Africa</h3>
              <p className="text-slate-400">Building wealth through cooperation</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">Wallet</a></li>
                <li><a href="#" className="hover:text-white">Loans</a></li>
                <li><a href="#" className="hover:text-white">Investments</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2026 Coopvest Africa. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
