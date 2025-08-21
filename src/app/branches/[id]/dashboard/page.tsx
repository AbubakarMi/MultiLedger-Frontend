
"use client";

import { useParams, useRouter } from 'next/navigation';
import { branchData, staffData } from '@/data/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/dashboard/stat-card';
import { Users, UserCheck, UserX, Building } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

export default function BranchDashboardPage() {
  const params = useParams();
  const router = useRouter();
  const branchId = params.id as string;
  
  const branch = branchData.find(b => b.id === branchId);
  const branchStaff = staffData.filter(s => s.branch === branch?.name);

  if (!branch) {
    return <div>Branch not found</div>;
  }

  const activeStaff = branchStaff.filter(s => s.status === 'Active').length;
  const onLeaveStaff = branchStaff.filter(s => s.status === 'On Leave').length;


  return (
    <div className="space-y-4">
        <div className="flex justify-between items-center">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold">Dashboard for {branch.name} Branch</h1>
                <p className="text-muted-foreground">An overview of branch-specific metrics and data.</p>
            </div>
            <Link href="/branches">
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to All Branches
                </Button>
            </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
             <StatCard
                title="Branch Location"
                value={branch.location}
                description="Primary operational area"
                Icon={Building}
            />
            <StatCard
                title="Total Staff"
                value={branchStaff.length.toString()}
                description="Total number of employees at this branch"
                Icon={Users}
            />
            <StatCard
                title="Active Staff"
                value={activeStaff.toString()}
                description="Currently active employees"
                Icon={UserCheck}
            />
             <StatCard
                title="Staff on Leave"
                value={onLeaveStaff.toString()}
                description="Employees currently on leave"
                Icon={UserX}
            />
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Staff List</CardTitle>
                <CardDescription>All employees registered under the {branch.name} branch.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {branchStaff.map(staff => (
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
                                    <TableCell className="text-center">
                                       <Badge variant={staff.status === "Active" ? "default" : "secondary"}>
                                           {staff.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/staff/${staff.id}`} passHref>
                                            <Button variant="outline" size="sm">View Profile</Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
