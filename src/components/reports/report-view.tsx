
"use client"

import React from 'react';
import html2pdf from 'html2pdf.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Wallet } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import type { ReportGenerationOutput } from '@/ai/flows/report-generation-flow';

interface ReportViewProps {
    report: ReportGenerationOutput;
}

export function ReportView({ report }: ReportViewProps) {

    const handleDownloadPdf = () => {
        const element = document.getElementById('pdf-section');
        const opt = {
            margin:       0.5,
            filename:     `${report.title.replace(/\s+/g, '-')}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save();
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                 <Button onClick={handleDownloadPdf}>
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                </Button>
            </div>
            <Card id="pdf-section">
                <CardHeader className="bg-muted/30">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <Wallet className="h-7 w-7" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl">{report.title}</CardTitle>
                                <CardDescription>Generated on: {new Date().toLocaleDateString()}</CardDescription>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 text-sm">
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Executive Summary</h3>
                            <p className="text-muted-foreground leading-relaxed">{report.executiveSummary}</p>
                        </div>
                        <Separator />
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Key Findings</h3>
                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                {report.keyFindings.map((finding, index) => (
                                    <li key={index}>{finding}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <div className="w-full grid grid-cols-2 gap-12 pt-16 text-sm">
                        <div className="border-t pt-2">
                            <p className="font-semibold">Branch Manager</p>
                            <p className="text-muted-foreground">Signature</p>
                        </div>
                        <div className="border-t pt-2">
                             <p className="font-semibold">Auditor</p>
                             <p className="text-muted-foreground">Signature</p>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
