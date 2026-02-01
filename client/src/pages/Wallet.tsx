import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function WalletPage() {
  const { data: balance, isLoading } = trpc.wallet.getBalance.useQuery();
  const { data: transactions } = trpc.wallet.getTransactionHistory.useQuery({ limit: 10 });

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="animate-spin w-8 h-8" /></div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Wallet</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6"><p className="text-sm text-slate-600">Balance</p><p className="text-2xl font-bold">${balance?.balance || 0}</p></Card>
        <Card className="p-6"><p className="text-sm text-slate-600">Contributions</p><p className="text-2xl font-bold">${balance?.totalContributions || 0}</p></Card>
        <Card className="p-6"><p className="text-sm text-slate-600">Withdrawals</p><p className="text-2xl font-bold">${balance?.totalWithdrawals || 0}</p></Card>
        <Card className="p-6"><p className="text-sm text-slate-600">Loans</p><p className="text-2xl font-bold">0</p></Card>
      </div>
      <div className="grid md:grid-cols-2 gap-4"><Button className="bg-green-600" size="lg">Deposit</Button><Button variant="outline" size="lg">Withdraw</Button></div>
    </div>
  );
}
