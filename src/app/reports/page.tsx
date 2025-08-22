
"use client"
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, FileText, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePicker } from "@/components/reports/date-picker";
import { generateReport, ReportGenerationOutput } from '@/ai/flows/report-generation-flow';
import { ReportView } from '@/components/reports/report-view';
import { useToast } from '@/hooks/use-toast';

const generatedReports = [
  { id: "REP001", name: "Q2 2024 Financial Summary", date: "2024-07-01", type: "Financial" },
  { id: "REP002", name: "June 2024 Expense Report", date: "2024-07-02", type: "Expense" },
  { id: "REP003", name: "H1 2024 Branch Performance", date: "2024-07-05", type: "Performance" },
  { id: "REP004", name: "Q2 2024 Attendance Analysis", date: "2024-07-08", type: "HR" },
];

export default function ReportsPage() {
    const [reportType, setReportType] = useState<string>('');
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [loading, setLoading] = useState(false);
    const [generatedReport, setGeneratedReport] = useState<ReportGenerationOutput | null>(null);
    const { toast } = useToast();

    const handleGenerateReport = async () => {
        if (!reportType || !startDate || !endDate) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please select a report type, start date, and end date.',
            });
            return;
        }

        setLoading(true);
        setGeneratedReport(null);
        try {
            const result = await generateReport({
                reportType,
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0],
            });
            setGeneratedReport(result);
        } catch (error) {
            console.error('Error generating report:', error);
            toast({
                variant: 'destructive',
                title: 'Error Generating Report',
                description: 'An unexpected error occurred. Please try again.',
            });
        } finally {
            setLoading(false);
        }
    };


  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Generate New Report</CardTitle>
          <CardDescription>Create custom reports based on your needs.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
                <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                    <SelectValue placeholder="Select Report Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Financial Summary">Financial Summary</SelectItem>
                    <SelectItem value="Expense Report">Expense Report</SelectItem>
                    <SelectItem value="Revenue Analysis">Revenue Analysis</SelectItem>
                    <SelectItem value="Branch Performance">Branch Performance</SelectItem>
                    <SelectItem value="HR & Attendance">HR & Attendance</SelectItem>
                </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <DatePicker placeholder="Start Date" date={startDate} setDate={setStartDate} />
            </div>
            <div className="space-y-2">
                <DatePicker placeholder="End Date" date={endDate} setDate={setEndDate} />
            </div>
            <Button className="w-full lg:w-auto self-end" onClick={handleGenerateReport} disabled={loading}>
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                    </>
                ) : (
                    <>
                        <FileText className="mr-2 h-4 w-4" />
                         Generate Report
                    </>
                )}
            </Button>
        </CardContent>
      </Card>
      
      {generatedReport && (
          <ReportView report={generatedReport} />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>Download previously generated reports.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Date Generated</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {generatedReports.map((report) => (
                    <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.id}</TableCell>
                    <TableCell>{report.name}</TableCell>
                    <TableCell>{report.date}</TableCell>
                    <TableCell>{report.type}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                        </Button>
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
