"use client"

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
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart"
import { mockChartData } from "@/lib/mock-data";

const chartConfig = {
  repaired: {
    label: "Repaired",
    color: "hsl(var(--chart-1))",
  },
  reused: {
    label: "Reused",
    color: "hsl(var(--chart-2))",
  },
  recycled: {
    label: "Recycled",
    color: "hsl(var(--chart-3))",
  },
  repurposed: {
    label: "Repurposed",
    color: "hsl(var(--chart-4))",
  },
}

export default function CircularityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Circularity Breakdown</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={mockChartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="repaired" fill="var(--color-repaired)" radius={4} />
            <Bar dataKey="reused" fill="var(--color-reused)" radius={4} />
            <Bar dataKey="recycled" fill="var(--color-recycled)" radius={4} />
            <Bar dataKey="repurposed" fill="var(--color-repurposed)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
