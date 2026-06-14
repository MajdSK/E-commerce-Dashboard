"use client"

import { Label, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./ui/chart"



export function ChartPieDonutText({ChartTitle, chartData}:{ChartTitle: string 
  chartData: {
    Categories?: string
    Brands?: string
    sales: number
  }[]}) {
  const translation: Record<string, string> = {
    "الفئات": "Categories",
    "الماركات": "Brands"
  };
  const ChartTitleT= translation[ChartTitle] || ChartTitle;
  const chartConfig = {
    first: {
      label: (ChartTitleT === 'Brands')? chartData[0].Brands : chartData[0].Categories,
      color: "var(--chart-5)",
    },
    second: {
      label: (ChartTitleT === 'Brands')? chartData[1].Brands : chartData[1].Categories,
      color: "var(--chart-4)",
    },
    third: {
      label: (ChartTitleT === 'Brands')? chartData[2].Brands : chartData[2].Categories,
      color: "var(--chart-3)",
    },
    fourth: {
      label: (ChartTitleT === 'Brands')? chartData[3].Brands : chartData[3].Categories,
      color: "var(--chart-2)",
    },
    fifth: {
      label: (ChartTitleT === 'Brands')? chartData[4].Brands : chartData[4].Categories,
      color: "var(--chart-1)",
    },
    other: {
      label: "other",
      color: "var(--muted-foreground)",
    },
  } satisfies ChartConfig
  return (
    <Card className="flex flex-col shrink-0">
      <CardHeader className="items-center pb-0">
        <CardTitle>{ChartTitle} <span className="inline rtl:hidden">Best Sellers:</span> <span className="hidden rtl:inline">الاكثر مبيعا:</span></CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0 mb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-62.5"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="sales"
              nameKey={ChartTitleT}
              innerRadius={40}
              strokeWidth={1}
              startAngle={-270}
              endAngle={90}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="auto"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          100
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          total sales
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex justify-start items-start flex-wrap gap-5 text-sm mt-0">
      { Object.values(chartConfig).map( (index)=>{
          return(
        <div className="flex justify-between gap-1 p-0 m-0 w-fit items-center">
          <div style={{background: index.color}} className={`w-2 h-2 shrink-0 rounded-xs`}></div>
          <div className="w-fit text-nowrap">{index.label}</div>
        </div>);
      })
      }
      </CardFooter>
    </Card>
  )
}
