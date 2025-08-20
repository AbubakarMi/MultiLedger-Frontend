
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
  'port harcourt': {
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
}

export function BranchPerformanceChart() {
    const { theme } = useTheme()
    const [activeBranch, setActiveBranch] = React.useState(branchPerformance[0].branch)

    const activeIndex = React.useMemo(
        () => branchPerformance.findIndex((item) => item.branch === activeBranch),
        [activeBranch]
    )
    const totalRevenue = React.useMemo(
        () => branchPerformance.reduce((acc, curr) => acc + curr.revenue, 0),
        []
    )


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Branch Performance</CardTitle>
        <CardDescription>Revenue distribution by branch - Last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={branchPerformance}
              dataKey="revenue"
              nameKey="branch"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({ outerRadius = 0, ...props }) => (
                 <g>
                    <Sector {...props} outerRadius={outerRadius + 10} />
                    <Sector
                        {...props}
                        outerRadius={outerRadius}
                        innerRadius={60}
                        fill={theme === 'dark' ? 'hsla(var(--muted-foreground), 0.3)' : 'hsla(var(--muted-foreground), 0.1)'}
                    />
                </g>
              )}
              onMouseEnter={(_, index) => {
                setActiveBranch(branchPerformance[index].branch)
              }}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
       <CardContent className="flex-1 pb-4">
         <div className="flex flex-col items-center justify-center mt-4">
             <span className="font-bold text-2xl">
              ₦{branchPerformance[activeIndex].revenue.toLocaleString()}
            </span>
             <span className="text-sm text-muted-foreground">
              {activeBranch} ({((branchPerformance[activeIndex].revenue / totalRevenue) * 100).toFixed(1)}%)
            </span>
          </div>
       </CardContent>
    </Card>
  )
}
