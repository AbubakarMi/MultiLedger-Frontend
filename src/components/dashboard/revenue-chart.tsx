"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
  ChartConfig
} from "@/components/ui/chart"
import { monthlyRevenue } from "@/data/mock-data"

const chartConfig = {
  total: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function RevenueChart() {
   const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("total")

  const total = React.useMemo(
    () => ({
      total: monthlyRevenue.reduce((acc, curr) => acc + curr.total, 0),
    }),
    []
  )

  return (
    <Card>
      <CardHeader 
        className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row"
      >
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the last 6 months</CardDescription>
        </div>
         <div
          className="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-5 sm:border-l sm:border-t-0 sm:py-6"
        >
          <span className="text-xs text-muted-foreground">Total Revenue</span>
          <span className="text-lg font-bold leading-none sm:text-2xl">
             ₦{total.total.toLocaleString()}
          </span>
        </div>
      </CardHeader>
      <CardContent  className="px-2 sm:p-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            accessibilityLayer
            data={monthlyRevenue}
             margin={{
              left: 12,
              right: 12,
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `₦${value / 1000}k`}
            />
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              padding={{ left: 10, right: 10 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent 
                indicator="dot"
                formatter={(value) => `₦${value.toLocaleString()}`}
              />}
            />
             <Bar
              dataKey="total"
              fill="var(--color-total)"
              radius={8}
              activeBar={
                <rect
                  width="100%"
                  height="100%"
                  x={0}
                  y={0}
                  fill="hsl(var(--accent))"
                />
              }
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
