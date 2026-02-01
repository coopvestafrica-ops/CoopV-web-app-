import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InvestmentsPage() {
  return <div className="space-y-6"><h1 className="text-3xl font-bold">Investments</h1><Button className="bg-green-600">Invest Now</Button><Card className="p-6"><p>No active investments</p></Card></div>;
}
