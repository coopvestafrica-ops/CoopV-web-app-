import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus, TrendingDown } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function LoansPage() {
  const { data: loans, isLoading } = trpc.loan.getLoans.useQuery();
  const applyMutation = trpc.loan.applyLoan.useMutation();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("12");
  const [purpose, setPurpose] = useState("");

  const handleApplyLoan = async () => {
    try {
      if (!amount || !duration || !purpose) {
        toast.error("Please fill in all fields");
        return;
      }
      await applyMutation.mutateAsync({
        amount,
        duration: parseInt(duration),
        purpose,
      });
      toast.success("Loan application created successfully");
      setAmount("");
      setDuration("12");
      setPurpose("");
      setDialogOpen(false);
    } catch (error) {
      toast.error("Failed to create loan application");
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="animate-spin w-8 h-8" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Loans</h1>
          <p className="text-slate-600">Apply for loans and track your borrowings</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700"><Plus className="w-4 h-4 mr-2" />Apply for Loan</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Apply for a Loan</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Loan Amount (USD)</label>
                <Input type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Duration (Months)</label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 Months</SelectItem>
                    <SelectItem value="6">6 Months</SelectItem>
                    <SelectItem value="12">12 Months</SelectItem>
                    <SelectItem value="24">24 Months</SelectItem>
                    <SelectItem value="36">36 Months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Purpose</label>
                <Select value={purpose} onValueChange={setPurpose}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select purpose" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="business">Business Expansion</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="health">Health & Medical</SelectItem>
                    <SelectItem value="housing">Housing</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleApplyLoan} disabled={applyMutation.isPending || !amount || !duration || !purpose} className="w-full bg-green-600 hover:bg-green-700">
                {applyMutation.isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Creating...</> : "Create Loan Application"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4">
        {loans?.map((l: any) => (
          <Card key={l.id} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${l.status === "approved" ? "bg-green-100 text-green-700" : l.status === "draft" ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}>
                  {l.status.charAt(0).toUpperCase() + l.status.slice(1)}
                </span>
                <p className="text-2xl font-bold text-slate-900 mt-2">${l.amount}</p>
                <p className="text-sm text-slate-600 mt-2">Duration: {l.duration} months • Purpose: {l.purpose}</p>
              </div>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
          </Card>
        ))}
      </div>
      {loans?.length === 0 && (
        <Card className="p-12 text-center">
          <TrendingDown className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">No loans yet</p>
          <p className="text-sm text-slate-500 mb-6">Start by applying for a loan to access cooperative financing</p>
        </Card>
      )}
    </div>
  );
}
