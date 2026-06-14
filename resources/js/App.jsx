import LogIn from "./pages/login";
import React, { useState, useEffect } from 'react';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router";
import { useLocation } from "react-router";
import Dashboard from "./pages/dashboard";
import { AppSidebar } from "../components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../components/ui/breadcrumb"
import { Separator } from "../components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../components/ui/sidebar"
import { TooltipProvider } from "../components/ui/tooltip";
import { LayoutDashboard, Users, ShieldCheck, Tag, CreditCard, ShoppingBag, User } from "lucide-react"
import { useLanguage } from "./context/language-context";
import UsersPage from "./pages/users";
import AdminsPage from "./pages/admins";
import { Sales } from "./pages/sales";
import { Products } from "./pages/products";
import Notifications from "./pages/notifications";
import Billings from "./pages/billings";
import axios from 'axios';

const getInitialActiveMenus = () => {
  const stored = localStorage.getItem("activeMenus");
  return stored ? JSON.parse(stored) : {
    "Main Menu": true,
    "Users": false,
    "Admins": false,
    "Sales": false,
    "Profits": false,
    "Products": false
  };
};

const dataAPI = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 10000,
  header: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

function useSidebarData() {
  const [activeMenus, setActiveMenus] = useState(getInitialActiveMenus);

  const data = {
    user: { name: 'Admin', email: 'Admin@dashboard.com', avatar: '' },
    navMain: [
      { arabicName: "الصفحة الرئيسية", englishName: "Main Menu", title: "Main Menu", url: "/Dashboard", icon: <LayoutDashboard />, isActive: activeMenus["Main Menu"] },
      { arabicName: "المستخدمون", englishName: "Users", title: "Users", url: "/Users", icon: <Users />, isActive: activeMenus["Users"] },
      { arabicName: "المشرفون", englishName: "Admins", title: "Admins", url: "/Admins", icon: <ShieldCheck />, isActive: activeMenus["Admins"] },
      { arabicName: "المبيعات", englishName: "Sales", title: "Sales", url: "/Sales", icon: <Tag />, isActive: activeMenus["Sales"] },
      { arabicName: "المنتجات", englishName: "Products", title: "Products", url: "/Products", icon: <ShoppingBag />, isActive: activeMenus["Products"] },
    ]
  };

  const handleMenuClick = (clickedTitle) => {
    const updatedMenus = Object.keys(activeMenus).reduce((activePage, key) => {
      activePage[key] = key === clickedTitle;
      return activePage;
    }, {});

    setActiveMenus(updatedMenus);
    localStorage.setItem("activeMenus", JSON.stringify(updatedMenus));
  };

  return { data, handleMenuClick };
}



const handleThemeChange = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('appearence') || 'light';
  });
  const makeTheme = () => {
    if (theme === 'dark') {
      localStorage.setItem("appearence", 'light');
    } else {
      localStorage.setItem("appearence", 'dark');
    }
    setTheme((theme === 'light') ? 'dark' : 'light');
  }
  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);
  return { makeTheme, theme, setTheme };
};


function App() {
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState("Overview");
  useEffect(() => {
    const formattedName = location.pathname
      .replace(/^\//, "")
      .replace(/-/g, " ");

    setActiveMenu(formattedName);
  }, [location.pathname]);
  const { data, handleMenuClick } = useSidebarData();
  const { language } = useLanguage();
  return (
    <div>
      <TooltipProvider>
        <Routes>
          <Route path="/LogIn" element={<LogIn />} />
          <Route
            path="/*"
            element={
              <SidebarProvider>
                <AppSidebar data={data} handleMenuClick={handleMenuClick} handleThemeChange={handleThemeChange} />
                <SidebarInset>
                  <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4">
                      <SidebarTrigger className="-ml-1" />
                      <Separator
                        orientation="vertical"
                        className="mr-2 data-vertical:h-4 data-vertical:self-auto"
                      />
                      <Breadcrumb>
                        <BreadcrumbList>
                          <BreadcrumbItem className="hidden md:block">
                            {
                              (activeMenu === 'Dashboard') ?
                                <BreadcrumbPage>
                                  {language === 'english' ? 'Dashboard' : 'لوحة التحكم'}
                                </BreadcrumbPage>
                                :
                                <Link
                                  to="/Dashboard"
                                  onClick={() => handleMenuClick('Main Menu')}
                                >
                                  {language === 'english' ? 'Dashboard' : 'لوحة التحكم'}
                                </Link>
                            }
                          </BreadcrumbItem>
                          {(activeMenu === 'Dashboard') ? null : <BreadcrumbSeparator className="hidden md:block" />}
                          <BreadcrumbItem>
                            <BreadcrumbPage>{(activeMenu === 'Dashboard') ? '' : <><span className="inline rtl:hidden">{data.navMain.filter(item => { return item.title === activeMenu })[0]?.englishName}</span><span className="hidden rtl:inline">{data.navMain.filter(item => { return item.title === activeMenu })[0]?.arabicName}</span></>}</BreadcrumbPage>
                          </BreadcrumbItem>
                        </BreadcrumbList>
                      </Breadcrumb>
                    </div>
                  </header>

                  <main className="flex-1 p-6">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/Dashboard" element={<Dashboard />} />
                      <Route path={`/Users`} element={<UsersPage />} />
                      <Route path={`/Admins`} element={<AdminsPage />} />
                      <Route path={`/Sales`} element={<Sales />} />
                      <Route path="/Products" element={<Products />} />
                      <Route path="/BillingUsers" element={<Billings />} />
                      <Route path="/NewUserNotifications" element={<Notifications />} />

                    </Routes>
                  </main>
                </SidebarInset>
              </SidebarProvider>
            }
          />
        </Routes>
      </TooltipProvider>
    </div >
  );
}
export { useSidebarData, App, dataAPI };