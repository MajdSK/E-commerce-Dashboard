"use client"
import { CartesianGrid, Area, AreaChart, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./ui/chart"
import {
  NativeSelect,
  NativeSelectOption,
} from "./ui/native-select"
import { useEffect, useState } from "react"


const chartConfig = {
  users: {
    label: 'users',
    color: 'var(--color-chart-5)'
  },
  sales: {
    label: 'sales',
    color: 'var(--color-chart-4)'
  },
  profits: {
    label: 'profits',
    color: 'var(--color-chart-3)'
  }
} satisfies ChartConfig
export function ChartLineDefault({ ChartTitle, ChartData }: {
  ChartTitle: string
  ChartData: {Hour: string 
    day: string
    week: string
    month: string
    year: string
    users?: number
    sales?: number
    profits?: number
  }[]
  timeStamp?: string
}) {
  function sumHourly({array}:{array: any[]}){
    return array.reduce((a,b)=> {if(!a[b.Hour]){a[b.Hour] = {...b};} else{a[b.Hour][configKey as keyof typeof b] += b[configKey as keyof typeof b]||0} return a;}, {} as Record<any,any>);
  }
  function sumWeekly({array}:{array: any[]}){
    return array.reduce((a,b)=> {if(!a[b.week]){a[b.week] = {...b};} else{a[b.week][configKey as keyof typeof b] += b[configKey as keyof typeof b]||0} return a;}, {} as Record<any,any>);
  }
  function sumMonthly({array}:{array: any[]}){
    return array.reduce((a,b)=> {if(!a[b.month]){a[b.month] = {...b};} else{a[b.month][configKey as keyof typeof b] += b[configKey as keyof typeof b]||0} return a;}, {} as Record<any,any>);
  }
  function sumYearly({array}:{array: any[]}){
    return array.reduce((a,b)=> {if(!a[b.year]){a[b.year] = {...b};} else{a[b.year][configKey as keyof typeof b] += b[configKey as keyof typeof b]||0} return a;}, {} as Record<any,any>);
  }
  const [TimeStamp, setTimeStamp] = useState("past day");
  function handleChangeTimestamp(event: React.ChangeEvent<HTMLSelectElement>){
    setTimeStamp(event.target.value);
  }
  const translation: Record<string, string> = {'المستخدمين': 'users', 'المبيعات':'sales', 'الارباح':"profits"};
  let configKey = translation[ChartTitle] || ChartTitle;
  const timeKeys: Record<string, string> = {
    "past day": "Hour",
    "past month": "week",
    "past year": "month",
    "all time": "year"
  };
  let startingObject = {Hour: "00:00", day: "day 1" ,week: "Week 1", month: "January",  year: "2020", [configKey === 'users' ? 'users' : configKey === 'sales' ? 'sales' : 'profits']: 0};
  let [FilteredChartData, setFilteredChartData] =  useState([startingObject,]);
  const activeXAxisKey = timeKeys[TimeStamp];
  useEffect(()=>{
    switch (TimeStamp){
      case 'past day':
        setFilteredChartData([startingObject, ...Object.values(sumHourly({array : ChartData?.filter((item)=>{return (item.day===ChartData[ChartData.length -1]?.day && (item.month===ChartData[ChartData.length -1]?.month && (item.year===ChartData[ChartData.length -1]?.year)))})}))as any[]]);
        break;
      case 'past month':
        setFilteredChartData([startingObject, ...Object.values(sumWeekly({array : ChartData?.filter((item)=>{return (item.month===ChartData[ChartData.length -1]?.month && (item.year===ChartData[ChartData.length -1]?.year))})})) as any[]]);
        break;
      case 'past year':
        setFilteredChartData([startingObject, ...Object.values(sumMonthly({array : ChartData?.filter((item)=>{return (item.year===ChartData[ChartData.length -1]?.year)})})) as any[]]);
        break;
      case 'all time':
        setFilteredChartData([startingObject, ...Object.values(sumYearly({array : ChartData||[]})) as any[]]);
        break;
    }
  }, [TimeStamp]);
  return (
    <Card  className="shrink-0">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{ChartTitle}</CardTitle>
            <CardDescription>{TimeStamp}</CardDescription>
          </div>
          <NativeSelect onChange={handleChangeTimestamp}>
            <NativeSelectOption value="past day">past day</NativeSelectOption>
            <NativeSelectOption value="past month">past month</NativeSelectOption>
            <NativeSelectOption value="past year">past year</NativeSelectOption>
            <NativeSelectOption value="all time">all time</NativeSelectOption>
          </NativeSelect>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={FilteredChartData}
          >
            <CartesianGrid vertical={true} />
            <XAxis
              dataKey = {activeXAxisKey}
              tickLine={true}
              axisLine={true}
              tickMargin={10}
              interval={0}
              tickFormatter={(value) =>  value}
  padding={{ left: 20, right: 20 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Area
              dataKey={configKey}
              type="natural"
              fill={`${chartConfig[configKey as keyof typeof chartConfig]?.color}`}
              fillOpacity={0.25}
              stroke={`${chartConfig[configKey as keyof typeof chartConfig]?.color}`}
              strokeWidth={1}
              dot={true}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
