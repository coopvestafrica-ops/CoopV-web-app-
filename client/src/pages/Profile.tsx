import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return <div className="space-y-6"><h1 className="text-3xl font-bold">Profile Settings</h1><Card className="p-6"><p>Manage your profile information</p></Card><Button className="bg-green-600">Edit Profile</Button></div>;
}
