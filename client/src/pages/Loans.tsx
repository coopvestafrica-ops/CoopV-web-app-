import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";

export default function LoansPage() {
  const { data: loans } = trpc.loan.getLoans.useQuery();
  return <div className="space-y-6"><h1 className="text-3xl font-bold">Loans</h1><Button className="bg-green-600">Apply for Loan</Button><div className="grid gap-4">{loans?.map((l: any) => <Card key={l.id} className="p-6"><p className="font-semibold">${l.amount}</p><p className="text-sm text-slate-600">{l.status}</p></Card>)}</div></div>;
}
