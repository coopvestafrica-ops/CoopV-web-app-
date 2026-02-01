import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReferralsPage() {
  return <div className="space-y-6"><h1 className="text-3xl font-bold">Referrals</h1><Button className="bg-green-600">Generate Code</Button><Card className="p-6"><p>No referrals yet</p></Card></div>;
}
