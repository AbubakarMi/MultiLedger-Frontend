"use client"

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton";
import { detectAnomalies, AnomalyDetectionOutput } from "@/ai/flows/anomaly-detection-flow";
import { monthlyRevenue, branchPerformance } from "@/data/mock-data";

type Alert = AnomalyDetectionOutput['anomalies'][0];

export function RecentAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnomalies() {
      try {
        setLoading(true);
        const savedTemp = typeof window !== "undefined" ? localStorage.getItem('ai_temperature') : '0.3';
        const temperature = savedTemp ? parseFloat(savedTemp) : 0.3;
        const result = await detectAnomalies({ monthlyRevenue, branchPerformance, temperature });
        setAlerts(result.anomalies);
      } catch (error) {
        console.error("Failed to fetch alerts:", error);
        // You can set default/fallback alerts here if needed
      } finally {
        setLoading(false);
      }
    }
    fetchAnomalies();
  }, []);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
        <CardDescription>
          AI-powered anomaly detection and important notifications.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="grid gap-1 w-full">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Skeleton className="h-4 w-12 ml-auto" />
            </div>
          ))
        ) : (
          alerts.map((alert, index) => (
            <div key={index} className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                 <AvatarImage src={`https://placehold.co/100x100.png`} alt="Avatar" data-ai-hint="alert icon"/>
                <AvatarFallback>{alert.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">{alert.name}</p>
                <p className="text-sm text-muted-foreground">{alert.description}</p>
              </div>
              <div className="ml-auto font-medium text-nowrap">{alert.time}</div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
