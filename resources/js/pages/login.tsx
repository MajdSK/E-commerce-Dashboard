import { LoginForm } from "../../components/login-form"

export default function LogIn() {
  if(localStorage.getItem('appearence') === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  if(localStorage.getItem('language') === 'arabic') document.documentElement.classList.add('rtl');
  else document.documentElement.classList.remove('rtl');
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  );
}
