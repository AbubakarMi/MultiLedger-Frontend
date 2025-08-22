
"use client"

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Printer, Wallet } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import type { ReportGenerationOutput } from '@/ai/flows/report-generation-flow';

interface ReportViewProps {
    report: ReportGenerationOutput;
}

export function ReportView({ report }: ReportViewProps) {

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            <style>
                {`
                    @media print {
                        body * {
                            visibility: hidden;
                        }
                        #print-section, #print-section * {
                            visibility: visible;
                        }
                        #print-section {
                            position: absolute;
                            left: 0;
                            top: 0;
                            width: 100%;
                        }
                        .no-print {
                            display: none;
                        }
                    }
                `}
            </style>
            <Card id="print-section">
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
                        <Button onClick={handlePrint} variant="outline" className="no-print">
                            <Printer className="mr-2 h-4 w-4" />
                            Print Report
                        </Button>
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
        </>
    );
}
