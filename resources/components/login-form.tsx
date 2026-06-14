import { useState } from "react"
import { cn } from "../lib/utils"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "./ui/field"
import { Input } from "./ui/input"
import { dataAPI } from "../js/App"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [error, setError] = useState<string>('');
  const loginHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loginData = new FormData(e.currentTarget);
    const userLogInData = {
      email: loginData.get('email'),
      password: loginData.get('password')
    };
    try{
      await dataAPI.post('',userLogInData);
      setError('');
      e.currentTarget.reset();
      
    }catch(err: any){
      setError(err.response?.data?.message || 'something went wrong... please try again');
      setInterval(() => {
        setError('');
      }, 5000);
    }
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className={`transition-all duration-500 ${(error !== '')? 'opacity-0' : 'opacity-100' }`}>
        <CardHeader>
          <CardTitle><span className="inline rtl:hidden">Login to your account</span><span className="hidden rtl:inline">قم بتسجيل الدخول الى حسابك</span></CardTitle>
          <CardDescription>
            <span className="inline rtl:hidden">Dashboard is accessable by admins - please log in</span>
            <span className="hidden rtl:inline">لوحة التحكم خاصة بالمشرفين فقط - قم بتسجيل الدخول للتحقق من الحساب</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={loginHandler}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email"><span className="inline rtl:hidden">Email</span> <span className="hidden rtl:inline">البريد الالكتروني</span></FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password"><span className="inline rtl:hidden">Password</span> <span className="hidden rtl:inline">كلمة المرور</span></FieldLabel>
                  
                </div>
                <Input name="password" id="password" type="password" placeholder="************" required />
                <a
                    href="/reset-password"
                    className="inline-block text-sm underline-offset-4 hover:underline"
                  >
                    <span className="inline rtl:hidden">Forgot your password?</span>
                    <span className="hidden rtl:inline">هل نسيت كلمة المرور؟</span>
                  </a>
              </Field>
              <Field>
                <Button type="submit"><span className="inline rtl:hidden">Log In</span>
                    <span className="hidden rtl:inline">تسجيل الدخول</span></Button>
                <Button variant="outline" type="button">
                  <span className="inline rtl:hidden">Log In using</span>
                    <span className="hidden rtl:inline">التسجيل بحساب</span> Google
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <Card className={`w-[50vw] p-10 transition-all duration-500 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 ${(error !== '')?  ' opacity-100 block' : ' opacity-0 hidden' }`}>
        <CardHeader>
          <CardTitle className="pb-5">there has been an error while logging you in...</CardTitle>
        <CardDescription>
          {error}
        </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
