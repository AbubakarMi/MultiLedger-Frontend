import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { BranchPerformanceChart } from "@/components/dashboard/branch-performance-chart";
import { RecentAlerts } from "@/components/dashboard/recent-alerts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$45,231.89"
          description="+20.1% from last month"
          Icon={DollarSign}
        />
        <StatCard
          title="Total Expenses"
          value="$21,123.45"
          description="+12.5% from last month"
          Icon={TrendingDown}
        />
        <StatCard
          title="Profit"
          value="$24,108.44"
          description="+35.3% from last month"
          Icon={TrendingUp}
        />
        <StatCard
          title="Staff Attendance"
          value="92.8%"
          description="-1.2% from yesterday"
          Icon={Users}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <RevenueChart />
        </div>
        <div className="lg:col-span-3">
            <BranchPerformanceChart />
        </div>
      </div>
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <AnomalyDetector />
        </div>
        <div className="lg:col-span-3">
          <RecentAlerts />
        </div>
      </div>
    </div>
  );
}
