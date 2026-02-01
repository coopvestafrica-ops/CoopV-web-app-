import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function KycPage() {
  return <div className="space-y-6"><h1 className="text-3xl font-bold">KYC Verification</h1><Card className="p-6"><p>Complete your KYC verification</p></Card><Button className="bg-green-600">Start Verification</Button></div>;
}
