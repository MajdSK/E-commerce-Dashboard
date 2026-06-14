import {ChartLineDefault} from "../../components/linear-chart"
import {ChartPieDonutText} from "../../components/donut-chart"
import {RecentUsersEn, RecentUsersAr} from "../../components/recent-users"
import {MostActiveUsersEn, MostActiveUsersAr} from "../../components/most-active-users"
import { useLanguage } from "../context/language-context"

export default function Dashboard({RecentSignedUsers = [{id:1, name: "majd skikr", email: 'majdskikr2005@gmail.com', created_at: '23/05/2005 08:05:23'}], MostSpendingUsers = [{id:1, name: "majd skikr", email: 'majdskikr2005@gmail.com', sumOfPayment: 1220}] }:{RecentSignedUsers?: {id:number 
  name:string
  email: string
  created_at: string
}[]
MostSpendingUsers: {
  id: number
  name: string
  email: string
  sumOfPayment: number
}[]}) {
  const UsersData = [
    { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2021", users: 80 },
    { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2022", users: 150 },
    { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2023", users: 310 },
    { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2024", users: 520 },
    { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2025", users: 780 },
  { Hour: "01:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 15 },
  { Hour: "02:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 22 },
  { Hour: "03:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 45 },
  { Hour: "04:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 68 },
  { Hour: "05:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 85 },
  { Hour: "06:00", day: "day 1", week: "Week 1", month: "January", year: "2026", users: 110 },
  { Hour: "12:00", day: "day 8",  week: "Week 1", month: "January", year: "2026", users: 120 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "January", year: "2026", users: 145 },
  { Hour: "12:00", day: "day 22", week: "Week 3", month: "January", year: "2026", users: 180 },
  { Hour: "12:00", day: "day 29", week: "Week 4", month: "January", year: "2026", users: 210 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "February", year: "2026", users: 240 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "March",    year: "2026", users: 295 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "April",    year: "2026", users: 320 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "May",      year: "2026", users: 380 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "June",     year: "2026", users: 450 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2027", users: 940 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2028", users: 1150 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2029", users: 1400 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2030", users: 1750 }
];
const SalesData = [
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2021", sales: 40 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2022", sales: 95 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2023", sales: 180 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2024", sales: 290 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2025", sales: 410 },
  { Hour: "01:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 8 },
  { Hour: "02:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 14 },
  { Hour: "03:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 29 },
  { Hour: "04:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 35 },
  { Hour: "05:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 50 },
  { Hour: "06:00", day: "day 1", week: "Week 1", month: "January", year: "2026", sales: 64 },
  { Hour: "12:00", day: "day 8",  week: "Week 1", month: "January", year: "2026", sales: 75 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "January", year: "2026", sales: 92 },
  { Hour: "12:00", day: "day 22", week: "Week 3", month: "January", year: "2026", sales: 115 },
  { Hour: "12:00", day: "day 29", week: "Week 4", month: "January", year: "2026", sales: 140 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "February", year: "2026", sales: 155 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "March",    year: "2026", sales: 180 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "April",    year: "2026", sales: 130 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "May",      year: "2026", sales: 210 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "June",     year: "2026", sales: 265 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2027", sales: 530 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2028", sales: 680 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2029", sales: 810 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2030", sales: 995 }
];

const ProfitsData = [
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2021", profits: 900 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2022", profits: 1800 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2023", profits: 4100 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2024", profits: 6900 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2025", profits: 9800 },
  { Hour: "01:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 200 },
  { Hour: "02:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 450 },
  { Hour: "03:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 890 },
  { Hour: "04:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 1100 },
  { Hour: "05:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 1450 },
  { Hour: "06:00", day: "day 1", week: "Week 1", month: "January", year: "2026", profits: 1900 },
  { Hour: "12:00", day: "day 8",  week: "Week 1", month: "January", year: "2026", profits: 2200 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "January", year: "2026", profits: 2900 },
  { Hour: "12:00", day: "day 22", week: "Week 3", month: "January", year: "2026", profits: 3400 },
  { Hour: "12:00", day: "day 29", week: "Week 4", month: "January", year: "2026", profits: 4200 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "February", year: "2026", profits: 4900 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "March",    year: "2026", profits: 5800 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "April",    year: "2026", profits: 3900 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "May",      year: "2026", profits: 6400 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "June",     year: "2026", profits: 8100 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2027", profits: 12400 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2028", profits: 15900 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2029", profits: 19200 },
  { Hour: "12:00", day: "day 15", week: "Week 2", month: "December", year: "2030", profits: 24500 }
];
const chartData1 = [
  { Brands: "brand1", sales: 275, fill: "var(--color-first)" },
  { Brands: "brand2", sales: 200, fill: "var(--color-second)" },
  { Brands: "brand3", sales: 287, fill: "var(--color-third)" },
  { Brands: "brand4", sales: 173, fill: "var(--color-fourth)" },
  { Brands: "brand5", sales: 173, fill: "var(--color-fifth)" },
  { Brands: "other", sales: 190, fill: "var(--color-other)" },
];
const chartData2 = [
  { Categories: "category1", sales: 275, fill: "var(--color-first)" },
  { Categories: "category2", sales: 200, fill: "var(--color-second)" },
  { Categories: "category3", sales: 287, fill: "var(--color-third)" },
  { Categories: "category4", sales: 173, fill: "var(--color-fourth)" },
  { Categories: "category5", sales: 173, fill: "var(--color-fifth)" },
  { Categories: "other", sales: 190, fill: "var(--color-other)" },
];
  const {makelanguage, language, setlanguage} = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string ;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
  return (
    <>
    {language === 'english' ? <div className="grid grid-cols-1 sm:grid-cols-3 w-full gap-2 md:gap-4 px-5 text-primary">
      <ChartLineDefault ChartTitle="users" ChartData={UsersData} />
      <ChartLineDefault ChartTitle="sales" ChartData={SalesData} />
      <ChartLineDefault ChartTitle="profits" ChartData={ProfitsData} />
      <ChartPieDonutText ChartTitle="Categories" chartData={chartData2} />
      <ChartPieDonutText ChartTitle="Brands" chartData={chartData1} />
      <RecentUsersEn Users={RecentSignedUsers} />
      <MostActiveUsersEn Users={MostSpendingUsers} />
    </div> :
    <div className="grid grid-cols-1 sm:grid-cols-3 w-full gap-2 sm:gap-4 px-5 text-primary">
      <ChartLineDefault ChartTitle="المستخدمين" ChartData={UsersData} />
      <ChartLineDefault ChartTitle="المبيعات" ChartData={SalesData} />
      <ChartLineDefault ChartTitle="الارباح" ChartData={ProfitsData} />
      <ChartPieDonutText ChartTitle="الفئات" chartData={chartData2} />
      <ChartPieDonutText ChartTitle="الماركات" chartData={chartData1} />
      <RecentUsersAr Users={RecentSignedUsers} />
      <MostActiveUsersAr Users={MostSpendingUsers} />
    </div>}
    </>
  );
}
