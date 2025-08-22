
"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
   const total = React.useMemo(
    () => monthlyRevenue.reduce((acc, curr) => acc + curr.total, 0),
    []
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>
          Total revenue for the last 6 months is ₦{total.toLocaleString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2 sm:p-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={monthlyRevenue}
            margin={{
              left: 12,
              right: 12,
              top: 10,
            }}
          >
            <defs>
              <linearGradient id="fillTotal" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-total)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-total)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <YAxis
              tickLine={false}
              axisLine={{
                stroke: 'hsl(var(--border))'
              }}
              tickMargin={8}
              tickFormatter={(value) => `₦${value / 1000}k`}
            />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={{
                stroke: 'hsl(var(--border))'
              }}
              tickMargin={10}
            />
            <ChartTooltip
              cursor={true}
              content={<ChartTooltipContent 
                indicator="line"
                labelClassName="text-sm"
                className="rounded-lg border bg-background/95 p-2 shadow-lg backdrop-blur-sm"
                formatter={(value) => `₦${value.toLocaleString()}`}
              />}
            />
            <Area
              dataKey="total"
              type="natural"
              fill="url(#fillTotal)"
              stroke="var(--color-total)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
