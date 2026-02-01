import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SupportPage() {
  return <div className="space-y-6"><h1 className="text-3xl font-bold">Support</h1><Button className="bg-green-600">Create Ticket</Button><Card className="p-6"><p>No support tickets</p></Card></div>;
}
