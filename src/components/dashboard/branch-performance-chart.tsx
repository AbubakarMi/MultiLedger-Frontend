
"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"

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

const ActiveDonutChart = ({ data }: { data: typeof branchPerformance }) => {
    const id = "pie-interactive"
    const { theme } = useTheme()
    const [activeIndex, setActiveIndex] = React.useState(0)

    const totalRevenue = React.useMemo(
        () => data.reduce((acc, curr) => acc + curr.revenue, 0),
        [data]
    )

    return (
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
                        data={data}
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
                            setActiveIndex(index)
                        }}
                    />
                </PieChart>
            </ChartContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center">
                <span className="text-lg font-bold">
                    {data[activeIndex].branch}
                </span>
                <span className="text-2xl font-bold">
                    ₦{data[activeIndex].revenue.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">
                    ({((data[activeIndex].revenue / totalRevenue) * 100).toFixed(1)}% of total)
                </span>
            </div>
        </div>
    )
}

export function BranchPerformanceChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Branch Performance</CardTitle>
        <CardDescription>Revenue distribution by branch - Last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
          <ActiveDonutChart data={branchPerformance} />
      </CardContent>
       <CardContent className="flex-1 pt-0 pb-4">
         <ChartLegend
            content={<ChartLegendContent nameKey="branch" />}
            className="-mt-2"
        />
       </CardContent>
    </Card>
  )
}
