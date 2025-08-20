"use client"
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';

const branchData = [
  { id: "BRN001", name: "North", manager: "Olivia Martin", employees: 25, status: "Active", location: "New York, USA" },
  { id: "BRN002", name: "South", manager: "Liam Garcia", employees: 18, status: "Active", location: "Houston, USA" },
  { id: "BRN003", name: "East", manager: "Sophia Rodriguez", employees: 32, status: "Active", location: "Miami, USA" },
  { id: "BRN004", name: "West", manager: "Noah Martinez", employees: 21, status: "Inactive", location: "Los Angeles, USA" },
  { id: "BRN005", name: "Central", manager: "Ava Wilson", employees: 45, status: "Active", location: "Chicago, USA" },
  { id: "BRN006", name: "Mountain", manager: "James Brown", employees: 15, status: "Active", location: "Denver, USA" },
];

export default function BranchesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBranches = useMemo(() =>
    branchData.filter(branch =>
      branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.manager.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.location.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [searchTerm]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Branches</CardTitle>
        <CardDescription>Manage and view details of all company branches.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Input
            placeholder="Search branches by name, manager, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Branch ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Manager</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-center">Employees</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {filteredBranches.length > 0 ? filteredBranches.map((branch) => (
                    <TableRow key={branch.id}>
                    <TableCell className="font-medium">{branch.id}</TableCell>
                    <TableCell>{branch.name}</TableCell>
                    <TableCell>{branch.manager}</TableCell>
                    <TableCell>{branch.location}</TableCell>
                    <TableCell className="text-center">{branch.employees}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={branch.status === "Active" ? "default" : "destructive"} className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20">
                           {branch.status}
                        </Badge>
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
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    </TableRow>
                )) : (
                    <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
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
