import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Loader2, ArrowDownLeft, ArrowUpRight, Plus, Minus } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

const depositSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  description: z.string().optional(),
});

export default function WalletPage() {
  const { data: balance, isLoading } = trpc.wallet.getBalance.useQuery();
  const { data: transactions } = trpc.wallet.getTransactionHistory.useQuery({ limit: 20 });
  const depositMutation = trpc.wallet.deposit.useMutation();
  const withdrawMutation = trpc.wallet.withdraw.useMutation();
  
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const handleDeposit = async () => {
    try {
      const validated = depositSchema.parse({ amount: depositAmount });
      await depositMutation.mutateAsync({
        amount: validated.amount,
        description: "Wallet deposit",
      });
      toast.success("Deposit initiated successfully");
      setDepositAmount("");
      setDepositOpen(false);
    } catch (error) {
      toast.error("Failed to process deposit");
    }
  };

  const handleWithdraw = async () => {
    try {
      const validated = depositSchema.parse({ amount: withdrawAmount });
      await withdrawMutation.mutateAsync({
        amount: validated.amount,
        description: "Wallet withdrawal",
      });
      toast.success("Withdrawal initiated successfully");
      setWithdrawAmount("");
      setWithdrawOpen(false);
    } catch (error) {
      toast.error("Failed to process withdrawal");
    }
  };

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
        <h1 className="text-3xl font-bold text-slate-900">Wallet</h1>
        <p className="text-slate-600">Manage your funds and track transactions</p>
      </div>

      {/* Balance Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <p className="text-sm text-green-700 font-medium mb-2">Available Balance</p>
          <p className="text-3xl font-bold text-green-900">${balance?.balance || "0.00"}</p>
          <p className="text-xs text-green-600 mt-2">Your current balance</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <p className="text-sm text-blue-700 font-medium mb-2">Total Contributions</p>
          <p className="text-3xl font-bold text-blue-900">${balance?.totalContributions || "0.00"}</p>
          <p className="text-xs text-blue-600 mt-2">Cumulative savings</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <p className="text-sm text-orange-700 font-medium mb-2">Total Withdrawals</p>
          <p className="text-3xl font-bold text-orange-900">${balance?.totalWithdrawals || "0.00"}</p>
          <p className="text-xs text-orange-600 mt-2">Amount withdrawn</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <p className="text-sm text-purple-700 font-medium mb-2">Active Loans</p>
          <p className="text-3xl font-bold text-purple-900">0</p>
          <p className="text-xs text-purple-600 mt-2">Pending repayment</p>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-4">
        <Dialog open={depositOpen} onOpenChange={setDepositOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700 text-white" size="lg">
              <Plus className="w-4 h-4 mr-2" />
              Deposit Funds
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Deposit Funds</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Amount (USD)</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="mt-1"
                />
              </div>
              <Button
                onClick={handleDeposit}
                disabled={depositMutation.isPending || !depositAmount}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {depositMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Deposit"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="lg">
              <Minus className="w-4 h-4 mr-2" />
              Withdraw Funds
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Amount (USD)</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="mt-1"
                />
              </div>
              <p className="text-xs text-slate-500">
                Available balance: ${balance?.balance || "0.00"}
              </p>
              <Button
                onClick={handleWithdraw}
                disabled={withdrawMutation.isPending || !withdrawAmount}
                className="w-full"
              >
                {withdrawMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Withdrawal"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Transaction History */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Transaction History</h2>
        <div className="space-y-3">
          {transactions && transactions.length > 0 ? (
            transactions.map((tx: any) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === "deposit"
                        ? "bg-green-100"
                        : "bg-red-100"
                    }`}
                  >
                    {tx.type === "deposit" ? (
                      <ArrowDownLeft className={`w-5 h-5 text-green-600`} />
                    ) : (
                      <ArrowUpRight className={`w-5 h-5 text-red-600`} />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 capitalize">
                      {tx.type === "deposit" ? "Deposit" : "Withdrawal"}
                    </p>
                    <p className="text-sm text-slate-600">{tx.description || tx.reference}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold text-lg ${
                      tx.type === "deposit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {tx.type === "deposit" ? "+" : "-"}${tx.amount}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(tx.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-600">No transactions yet</p>
              <p className="text-sm text-slate-500 mt-1">
                Start by making your first deposit
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
