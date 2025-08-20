"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { staffData } from "@/data/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function StaffDetailPage() {
  const params = useParams();
  const { toast } = useToast();
  const staffMember = staffData.find((s) => s.id === params.id);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(staffMember);

  if (!staffMember) {
    return <div>Staff member not found</div>;
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => prev ? { ...prev, [id]: value } : null);
  };
  
  const handleSelectChange = (id: string, value: string) => {
     setFormData(prev => prev ? { ...prev, [id]: value } : null);
  }

  const handleSave = () => {
    // Here you would typically send data to a server
    console.log("Saving data:", formData);
    toast({
        title: "Profile Updated",
        description: `${formData?.name}'s details have been successfully saved.`,
    })
    setIsEditing(false);
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20">{status}</Badge>;
      case "On Leave":
        return <Badge className="bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-500/20">{status}</Badge>;
      case "Terminated":
        return <Badge variant="destructive">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };


  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={`https://placehold.co/100x100.png`} alt={staffMember.name} data-ai-hint="person avatar" />
                    <AvatarFallback>{staffMember.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-3xl">{staffMember.name}</CardTitle>
                    <CardDescription>{staffMember.role} - {staffMember.branch} Branch</CardDescription>
                     <div className="mt-2">{getStatusBadge(staffMember.status)}</div>
                </div>
            </div>
            <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? 'outline' : 'default'}>
                {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
        </div>
      </CardHeader>
      <CardContent className="mt-4">
        {isEditing ? (
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={formData?.name} onChange={handleInputChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={formData?.email} onChange={handleInputChange} />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" value={formData?.phone} onChange={handleInputChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Input id="role" value={formData?.role} onChange={handleInputChange} />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="branch">Branch</Label>
                        <Input id="branch" value={formData?.branch} onChange={handleInputChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select value={formData?.status} onValueChange={(value) => handleSelectChange('status', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="On Leave">On Leave</SelectItem>
                                <SelectItem value="Terminated">Terminated</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div><span className="font-medium text-muted-foreground">Employee ID:</span> {staffMember.id}</div>
                <div><span className="font-medium text-muted-foreground">Join Date:</span> {staffMember.joinDate}</div>
                <div><span className="font-medium text-muted-foreground">Email:</span> {staffMember.email}</div>
                <div><span className="font-medium text-muted-foreground">Phone:</span> {staffMember.phone}</div>
            </div>
        )}
      </CardContent>
      {isEditing && (
        <CardFooter>
            <Button onClick={handleSave}>Save Changes</Button>
        </CardFooter>
      )}
    </Card>
  );
}
