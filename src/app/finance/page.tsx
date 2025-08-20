"use client"
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Download } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const transactions = [
  { id: "TRN001", date: "2024-07-15", description: "Office Supply Purchase", category: "Expenses", amount: -250.75, status: "Completed" },
  { id: "TRN002", date: "2024-07-14", description: "Client Payment - Project A", category: "Revenue", amount: 5000.00, status: "Completed" },
  { id: "TRN003", date: "2024-07-13", description: "Monthly Rent", category: "Expenses", amount: -2500.00, status: "Completed" },
  { id: "TRN004", date: "2024-07-12", description: "Software Subscription", category: "Expenses", amount: -99.00, status: "Pending" },
  { id: "TRN005", date: "2024-07-11", description: "Client Payment - Project B", category: "Revenue", amount: 7500.00, status: "Completed" },
  { id: "TRN006", date: "2024-07-10", description: "Utility Bill", category: "Expenses", amount: -150.20, status: "Failed" },
];

const invoices = [
  { id: "INV001", client: "Acme Inc.", date: "2024-07-10", amount: 5000.00, status: "Paid" },
  { id: "INV002", client: "Innovate LLC", date: "2024-07-05", amount: 12000.00, status: "Due in 10 days" },
  { id: "INV003", client: "Solutions Co.", date: "2024-06-25", amount: 3500.00, status: "Overdue" },
];


export default function FinancePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = useMemo(() =>
    transactions.filter(t => t.description.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm]
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
      case "Paid":
        return <Badge className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20">{status}</Badge>;
      case "Pending":
        return <Badge className="bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-500/20">{status}</Badge>;
      case "Failed":
      case "Overdue":
        return <Badge variant="destructive">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Management</CardTitle>
        <CardDescription>Track revenue, expenses, and financial summaries.</CardDescription>
      </CardHeader>
      <CardContent>
       <Tabs defaultValue="transactions">
          <TabsList className="grid w-full grid-cols-2 max-w-sm">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
          </TabsList>
          <TabsContent value="transactions">
            <div className="my-4 flex justify-between items-center">
                <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                />
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredTransactions.map(t => (
                            <TableRow key={t.id}>
                                <TableCell className="font-medium">{t.id}</TableCell>
                                <TableCell>{t.date}</TableCell>
                                <TableCell>{t.description}</TableCell>
                                <TableCell>
                                <Badge variant={t.category === "Revenue" ? "default" : "secondary"}>
                                    {t.category}
                                </Badge>
                                </TableCell>
                                <TableCell className={`text-right ${t.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ₦{t.amount.toFixed(2)}
                                </TableCell>
                                <TableCell className="text-center">{getStatusBadge(t.status)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
          </TabsContent>
           <TabsContent value="invoices">
             <div className="my-4 flex justify-between items-center">
                <Input
                    placeholder="Search invoices by client..."
                    className="max-w-sm"
                />
            </div>
             <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead>Client</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map(i => (
                            <TableRow key={i.id}>
                                <TableCell>{i.id}</TableCell>
                                <TableCell>{i.client}</TableCell>
                                <TableCell>{i.date}</TableCell>
                                <TableCell className="text-right">₦{i.amount.toFixed(2)}</TableCell>
                                <TableCell className="text-center">{getStatusBadge(i.status)}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">
                                        <Download className="h-3 w-3 mr-2" />
                                        PDF
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
