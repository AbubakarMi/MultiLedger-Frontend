
"use client";

import { useParams } from 'next/navigation';
import { branchData, staffData } from '@/data/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, User, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


export default function BranchDetailPage() {
  const params = useParams();
  const branchId = params.id as string;
  
  const branch = branchData.find(b => b.id === branchId);
  const branchStaff = staffData.filter(s => s.branch === branch?.name);

  if (!branch) {
    return <div>Branch not found</div>;
  }

  return (
    <div className="space-y-4">
       <Link href="/branches">
            <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Branches
            </Button>
        </Link>
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-3xl">{branch.name} Branch</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" /> {branch.location}
                        </CardDescription>
                    </div>
                    <Badge variant={branch.status === "Active" ? "default" : "destructive"} className={branch.status === "Active" ? "bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20" : ""}>
                        {branch.status}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <span className="text-muted-foreground">Manager:</span>
                            <p className="font-semibold">{branch.manager}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <span className="text-muted-foreground">Employees:</span>
                            <p className="font-semibold">{branch.employees}</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-2">Staff Members</h3>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Role</TableHead>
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
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
