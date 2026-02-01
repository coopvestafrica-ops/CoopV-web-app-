import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const { data: balance, isLoading } = trpc.wallet.getBalance.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Welcome back to your Coopvest account</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <p className="text-sm text-slate-600 mb-1">Total Balance</p>
          <p className="text-3xl font-bold text-slate-900">${balance?.balance || 0}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-slate-600 mb-1">Total Contributions</p>
          <p className="text-3xl font-bold text-slate-900">${balance?.totalContributions || 0}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-slate-600 mb-1">Active Loans</p>
          <p className="text-3xl font-bold text-slate-900">0</p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <a href="/wallet" className="p-4 border border-slate-200 rounded-lg hover:border-green-500 transition">
            <p className="font-semibold text-slate-900">Wallet</p>
            <p className="text-sm text-slate-600">Manage funds</p>
          </a>
          <a href="/loans" className="p-4 border border-slate-200 rounded-lg hover:border-green-500 transition">
            <p className="font-semibold text-slate-900">Loans</p>
            <p className="text-sm text-slate-600">Apply or track</p>
          </a>
          <a href="/investments" className="p-4 border border-slate-200 rounded-lg hover:border-green-500 transition">
            <p className="font-semibold text-slate-900">Investments</p>
            <p className="text-sm text-slate-600">Grow wealth</p>
          </a>
          <a href="/referrals" className="p-4 border border-slate-200 rounded-lg hover:border-green-500 transition">
            <p className="font-semibold text-slate-900">Referrals</p>
            <p className="text-sm text-slate-600">Earn rewards</p>
          </a>
        </div>
      </Card>
    </div>
  );
}
