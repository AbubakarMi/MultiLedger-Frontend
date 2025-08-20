"use client"
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const staffData = [
  { id: "EMP001", name: "Olivia Martin", email: "olivia.m@clarity.com", role: "Branch Manager", branch: "North", status: "Active" },
  { id: "EMP002", name: "Liam Garcia", email: "liam.g@clarity.com", role: "Finance Officer", branch: "South", status: "Active" },
  { id: "EMP003", name: "Sophia Rodriguez", email: "sophia.r@clarity.com", role: "HR Officer", branch: "East", status: "On Leave" },
  { id: "EMP004", name: "Noah Martinez", email: "noah.m@clarity.com", role: "Staff", branch: "West", status: "Active" },
  { id: "EMP005", name: "Ava Wilson", email: "ava.w@clarity.com", role: "Auditor", branch: "Central", status: "Terminated" },
  { id: "EMP006", name: "James Brown", email: "james.b@clarity.com", role: "Staff", branch: "Mountain", status: "Active" },
];

export default function StaffPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStaff = useMemo(() =>
    staffData.filter(staff =>
      staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.branch.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [searchTerm]
  );
   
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
        <CardTitle>Staff & Attendance</CardTitle>
        <CardDescription>Manage staff information and track attendance records.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-between items-center">
          <Input
            placeholder="Search staff by name, email, or branch..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Button>Add New Staff</Button>
        </div>
         <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {filteredStaff.length > 0 ? filteredStaff.map((staff) => (
                    <TableRow key={staff.id}>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={`https://placehold.co/40x40.png`} alt={staff.name} data-ai-hint="person avatar" />
                                <AvatarFallback>{staff.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">{staff.name}</div>
                                <div className="text-sm text-muted-foreground">{staff.email}</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>{staff.role}</TableCell>
                    <TableCell>{staff.branch}</TableCell>
                    <TableCell className="text-center">
                        {getStatusBadge(staff.status)}
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>View Profile</DropdownMenuItem>
                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
                            <DropdownMenuItem>View Attendance</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Terminate</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    </TableRow>
                )) : (
                     <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            No results found.
                        </TableCell>
                    </TableRow>
                )}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
