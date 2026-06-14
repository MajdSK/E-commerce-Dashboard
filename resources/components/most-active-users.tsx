import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from './ui/card'
import { Button } from "./ui/button"

export function MostActiveUsersEn({ Users = [{ id: 1, name: "majd skikr", email: 'majdskikr2005@gmail.com', sumOfPayment: 12251 }] }: {
  Users?: {
    id: number
    name: string
    email: string
    sumOfPayment: number
  }[]
}) {
  return (
    <Card className="w-full mx-auto col-span-1 sm:col-span-3">
      <CardHeader>
        <CardTitle>
          Recent Signed Users
        </CardTitle>
        <CardDescription>
          these are the last 8 people that have been signed up newly
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:1">
        {Users.map((User) => {
          return (
            <>
              <div className="hidden sm:flex sm:w-full h-fit sm:p-2">
                <CardContent className="flex flex-nowrap gap-5 justify-between w-full">
                  <p>User ID: <span className="text-primary">{User.id}</span></p>
                  <p className="border-l border-foreground w-1 h-full"></p>
                  <p>User Name: <span className="text-primary">{User.name}</span></p>
                  <p className="border-l border-foreground w-1 h-full"></p>
                  <p>User Email: <span className="text-primary">{User.email}</span></p>
                  <p className="border-l border-foreground w-1 h-full"></p>
                  <p>User total spendings on the app: <span className="text-primary">{User.sumOfPayment}$</span></p>
                </CardContent>
              </div>
              <Button className="visible sm:hidden" onClick={() => {
                document.getElementById(`information-card-${User?.id}`)?.classList.contains('hidden') ?
                  document.getElementById(`information-card-${User?.id}`)?.classList.remove('hidden') :
                  document.getElementById(`information-card-${User?.id}`)?.classList.add('hidden')
              }} variant="outline">
                {User?.name}
              </Button>
              <div onClick={() => {
                document.getElementById(`information-card-${User?.id}`)?.classList.contains('hidden') ?
                  document.getElementById(`information-card-${User?.id}`)?.classList.remove('hidden') :
                  document.getElementById(`information-card-${User?.id}`)?.classList.add('hidden')
              }} id={`information-card-${User.id}`} className="px-10 py-5 sm:hidden hidden w-full h-full bg-black/15 justify-center items-center backdrop-blur fixed top-0 right-0 left-0">
                <Card className="w-[95vw] h-2/3 rounded left-1/2 -translate-x-1/2 -translate-y-1/2 absolute top-1/2">
                  <CardHeader>
                    <CardTitle>
                      {User.name} information card
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-start justify-start flex-col gap-y-10">
                    <p>User ID: <span className="text-primary">{User.id}</span></p>
                    <p>User Name: <span className="text-primary">{User.name}</span></p>
                    <p>User Email: <span className="text-primary">{User.email}</span></p>
                    <p>User total spendings on the app: <span className="text-primary">{User.sumOfPayment}$</span></p>
                  </CardContent>
                </Card>
              </div>
            </>
          )
        })}
      </CardContent>
    </Card>
  )
}

export function MostActiveUsersAr({ Users = [{ id: 1, name: "majd skikr", email: 'majdskikr2005@gmail.com', sumOfPayment:12243 }] }: {
  Users?: {
    id: number
    name: string
    email: string
    sumOfPayment: number
  }[]
}) {
  return (
    <Card className="w-full mx-auto col-span-1 sm:col-span-3">
        <CardHeader>
          <CardTitle>
            أكثر المستخدمين فعالية
          </CardTitle>
          <CardDescription>
            هؤلاء هم اكثر 8 مستخدمين فعالية:
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:1">
        {Users.map((User)=>{return(
          <>
          <div className="hidden sm:flex sm:w-full h-fit sm:p-2">
            <CardContent className="flex flex-nowrap gap-5 justify-between w-full">
              <p>الرقم التعريفي للمستخدم: <span className="text-primary">{User.id}</span></p>
              <p className="border-l border-foreground w-1 h-full"></p>
              <p>اسم المستخدم: <span className="text-primary">{User.name}</span></p>
              <p className="border-l border-foreground w-1 h-full"></p>
              <p>البريد الالكتروني للمستخدم: <span className="text-primary">{User.email}</span></p>
              <p className="border-l border-foreground w-1 h-full"></p>
              <p>اجمالي المبلغ المدفوع من المستخدم ضمن التطبيق: <span className="text-primary">{User.sumOfPayment}$</span></p>
            </CardContent>
          </div>
          <Button className="visible sm:hidden" onClick={()=>{
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.contains('hidden')?
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.remove('hidden'):
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.add('hidden')} } variant="outline">
              {User?.name}
          </Button>
          <div onClick={()=>{
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.contains('hidden')?
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.remove('hidden'):
            document.getElementById(`information-card-ar-${User?.id}`)?.classList.add('hidden')} } id={`information-card-ar-${User.id}`} className="px-10 py-5 sm:hidden hidden w-full h-full bg-black/15 justify-center items-center backdrop-blur fixed top-0 right-0 left-0">
            <Card className="w-[95vw] h-2/3 rounded left-1/2 -translate-x-1/2 -translate-y-1/2 absolute top-1/2">
              <CardHeader>
                <CardTitle>
                  البطاقة التعريفية ل:{User.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-start justify-start flex-col gap-y-10">
                <p>الرقم التعريفي للمستخدم: <span className="text-primary">{User.id}</span></p>
                <p>اسم المستخدم: <span className="text-primary">{User.name}</span></p>
                <p>البريد الالكتروني للمستخدم: <span className="text-primary">{User.email}</span></p>
                <p>اجمالي المبلغ المدفوع من المستخدم ضمن التطبيق: <span className="text-primary">{User.sumOfPayment}$</span></p>
              </CardContent>
            </Card>
          </div>
          </>
          )})}
        </CardContent>
      </Card>
  )
}