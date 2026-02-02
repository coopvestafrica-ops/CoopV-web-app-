import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, XCircle, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function GuarantorPage() {
  const { data: requests, isLoading } = trpc.guarantor.getGuarantorRequests.useQuery();
  const acceptMutation = trpc.guarantor.acceptGuarantorRequest.useMutation();
  const rejectMutation = trpc.guarantor.rejectGuarantorRequest.useMutation();

  const handleAccept = async (guarantorId: number) => {
    try {
      await acceptMutation.mutateAsync({ guarantorId });
      toast.success("Guarantor request accepted");
    } catch (error) {
      toast.error("Failed to accept request");
    }
  };

  const handleReject = async (guarantorId: number) => {
    try {
      await rejectMutation.mutateAsync({ guarantorId, reason: "Declined by user" });
      toast.success("Guarantor request rejected");
    } catch (error) {
      toast.error("Failed to reject request");
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen"><Loader2 className="animate-spin w-8 h-8" /></div>;
  }

  const pending = requests?.filter((r: any) => r.status === "pending") || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Guarantor Requests</h1>
        <p className="text-slate-600">Manage your guarantor responsibilities</p>
      </div>

      {pending.length > 0 && (
        <div className="grid gap-4">
          {pending.map((req: any) => (
            <Card key={req.id} className="p-6 border-orange-200 bg-orange-50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-900">Loan Guarantee Request</p>
                  <p className="text-2xl font-bold text-slate-900 mt-2">Loan ID: {req.loanId}</p>
                  <p className="text-sm text-slate-600 mt-2">Requested on {new Date(req.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleAccept(req.id)} disabled={acceptMutation.isPending} className="bg-green-600 hover:bg-green-700"><CheckCircle className="w-4 h-4 mr-2" />Accept</Button>
                  <Button onClick={() => handleReject(req.id)} disabled={rejectMutation.isPending} variant="outline" className="border-red-300"><XCircle className="w-4 h-4 mr-2" />Reject</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {requests?.length === 0 && (
        <Card className="p-12 text-center">
          <Clock className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">No guarantor requests</p>
          <p className="text-sm text-slate-500">When someone requests you as a guarantor, it will appear here</p>
        </Card>
      )}
    </div>
  );
}
