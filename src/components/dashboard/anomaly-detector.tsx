"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { detectFinancialAnomalies } from "@/ai/flows/detect-financial-anomalies";
import { detectAttendanceAnomalies } from "@/ai/flows/detect-attendance-anomalies";
import { AlertCircle, Bot } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AnomalyDetector() {
  const { toast } = useToast();
  const [financialData, setFinancialData] = useState("");
  const [attendanceData, setAttendanceData] = useState("");
  const [financialResult, setFinancialResult] = useState<{
    anomalies: string[];
    summary: string;
  } | null>(null);
  const [attendanceResult, setAttendanceResult] = useState<{
    anomalies: string;
    summary: string;
  } | null>(null);
  const [loading, setLoading] = useState<"financial" | "attendance" | null>(
    null
  );

  const handleFinancialAnalysis = async () => {
    if (!financialData.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please provide financial data to analyze.",
      });
      return;
    }
    setLoading("financial");
    setFinancialResult(null);
    try {
      const result = await detectFinancialAnomalies({
        financialData,
      });
      setFinancialResult(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not analyze financial data.",
      });
    } finally {
      setLoading(null);
    }
  };

  const handleAttendanceAnalysis = async () => {
    if (!attendanceData.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please provide attendance records to analyze.",
      });
      return;
    }
    setLoading("attendance");
    setAttendanceResult(null);
    try {
      const result = await detectAttendanceAnomalies({
        attendanceRecords: attendanceData,
      });
      setAttendanceResult(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not analyze attendance records.",
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle>AI-Powered Anomaly Detection</CardTitle>
        </div>
        <CardDescription>
          Analyze financial and attendance data for unusual patterns.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="financial">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
          </TabsList>
          <TabsContent value="financial" className="space-y-4 pt-4">
            <Textarea
              placeholder="Paste financial data here (e.g., CSV or JSON format)"
              value={financialData}
              onChange={(e) => setFinancialData(e.target.value)}
              rows={6}
            />
            <Button
              onClick={handleFinancialAnalysis}
              disabled={loading === "financial"}
            >
              {loading === "financial"
                ? "Analyzing..."
                : "Analyze Financial Data"}
            </Button>
            {financialResult && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Analysis Complete</AlertTitle>
                <AlertDescription className="space-y-2">
                  <p className="font-semibold">Summary:</p>
                  <p>{financialResult.summary}</p>
                  <p className="font-semibold">Detected Anomalies:</p>
                  <ul className="list-disc pl-5">
                    {financialResult.anomalies.map((anomaly, index) => (
                      <li key={index}>{anomaly}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
          <TabsContent value="attendance" className="space-y-4 pt-4">
            <Textarea
              placeholder="Paste attendance records here (e.g., JSON format)"
              value={attendanceData}
              onChange={(e) => setAttendanceData(e.target.value)}
              rows={6}
            />
            <Button
              onClick={handleAttendanceAnalysis}
              disabled={loading === "attendance"}
            >
              {loading === "attendance"
                ? "Analyzing..."
                : "Analyze Attendance"}
            </Button>
             {attendanceResult && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Analysis Complete</AlertTitle>
                <AlertDescription className="space-y-2">
                  <p className="font-semibold">Summary:</p>
                  <p>{attendanceResult.summary}</p>
                  <p className="font-semibold">Detected Anomalies (JSON):</p>
                  <pre className="text-xs whitespace-pre-wrap bg-muted p-2 rounded-md">
                    <code>{JSON.stringify(JSON.parse(attendanceResult.anomalies), null, 2)}</code>
                  </pre>
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
