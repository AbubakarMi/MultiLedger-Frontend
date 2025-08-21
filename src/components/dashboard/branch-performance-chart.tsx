
"use client"

import * as React from "react"
import { Pie, PieChart, Sector, Cell } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig
} from "@/components/ui/chart"
import { branchPerformance } from "@/data/mock-data"
import { useTheme } from "next-themes"

const chartConfig = {
  revenue: {
    label: "Revenue",
  },
  lagos: {
    label: "Lagos",
    color: "hsl(var(--chart-1))",
  },
  abuja: {
    label: "Abuja",
    color: "hsl(var(--chart-2))",
  },
  "port harcourt": {
    label: "Port Harcourt",
    color: "hsl(var(--chart-3))",
  },
  ibadan: {
    label: "Ibadan",
    color: "hsl(var(--chart-4))",
  },
  kano: {
    label: "Kano",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig;

export function BranchPerformanceChart() {
    const id = "pie-interactive"
    const { theme } = useTheme()
    const [activeIndex, setActiveIndex] = React.useState(0)

    const chartData = branchPerformance;

    const totalRevenue = React.useMemo(
        () => chartData.reduce((acc, curr) => acc + curr.revenue, 0),
        [chartData]
    )
    
    const activeBranch = chartData[activeIndex];


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Branch Performance</CardTitle>
        <CardDescription>Revenue distribution by branch - Last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
         <div className="w-full h-[300px] relative">
            <ChartContainer
            id={id}
            config={chartConfig}
            className="mx-auto aspect-square h-full"
            >
                <PieChart>
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                    />
                    <Pie
                        data={chartData}
                        dataKey="revenue"
                        nameKey="branch"
                        innerRadius={65}
                        strokeWidth={5}
                        activeIndex={activeIndex}
                        activeShape={({ outerRadius = 0, ...props }) => (
                            <g>
                                <Sector {...props} outerRadius={outerRadius + 8} />
                                <Sector
                                    {...props}
                                    outerRadius={outerRadius}
                                    innerRadius={65}
                                />
                            </g>
                        )}
                        onMouseEnter={(_, index) => {
                            if (index !== null) {
                                setActiveIndex(index)
                            }
                        }}
                    >
                         {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={chartConfig[entry.branch.toLowerCase() as keyof typeof chartConfig]?.color || "hsl(var(--muted))"} />
                        ))}
                    </Pie>
                     <ChartLegend
                        content={<ChartLegendContent nameKey="branch" />}
                        className="-mt-2"
                    />
                </PieChart>
            </ChartContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-lg font-bold">
                    {activeBranch.branch}
                </span>
                <span className="text-2xl font-bold">
                    ₦{activeBranch.revenue.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">
                    ({((activeBranch.revenue / totalRevenue) * 100).toFixed(1)}% of total)
                </span>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
