import { useEffect, useState } from "react"
import { useLanguage } from "../js/context/language-context"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent
} from "./ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./ui/sidebar"
import { dataAPI } from "../js/App"
import { Skeleton } from "./ui/skeleton"
import { ChevronsUpDownIcon, Languages, BadgeCheckIcon, CreditCardIcon, BellIcon, LogOutIcon, Sun, Moon } from "lucide-react"
export function NavUser({
  user,
  handleThemeChange,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
  handleThemeChange: Function
}) {
  const [hoveredNotif, setHoveredNotif] = useState<boolean>(false)
  const [hoveredBill, setHoveredBill] = useState<boolean>(false)
  const { makeTheme, theme, setTheme } = handleThemeChange();
  const { makelanguage, language, setlanguage } = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
  interface ordersData {
    username: string;
    amount: number;
  }
  const [orders, setOrders] = useState<ordersData[]>([]);
  const [ordersloading, setOrdersloading] = useState<boolean>(false);
  interface NewUsersData {
    username: string;
    date: string;
  }
  const [NewUsers, setNewUsers] = useState<NewUsersData[]>([]);
  const [NewUsersloading, setNewUsersloading] = useState<boolean>(false);


  const BillingTriggerHandler = async (hoveredBill: boolean) => {
    if (hoveredBill) {
      setOrdersloading(true);
      try {
        const response = await dataAPI.get('', { params: { limit: 3 } });
        setOrders(JSON.parse(response?.data || '[]'));
      } catch (err: any) {
        alert(err.response.data.message||'failed to load resources')
      } finally {
        setOrdersloading(false);
      }
    }
  }
  const NewUsersTriggerHandler = async (hoveredNotif: boolean) => {
    if (hoveredNotif) {
      setNewUsersloading(true);
      try {
        const response = await dataAPI.get('', { params: { limit: 3 } });
        setNewUsers(JSON.parse(response?.data || '[]'));
      } catch (err: any) {
        alert(err.response.data.message||'failed to load resources')
      } finally {
        setNewUsersloading(false);
      }
    }
  }

  useEffect(() => {
    BillingTriggerHandler(hoveredBill);
  }, [hoveredBill]);
  useEffect(() => {
    NewUsersTriggerHandler(hoveredNotif);
  }, [hoveredNotif]);

  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">AD</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-fit"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-lg">AD</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user.name}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup >
              <DropdownMenuItem onClick={makeTheme}>
                <Sun style={{ display: (theme === 'dark') ? 'none' : 'default' }} /> <Moon style={{ display: (theme === 'light') ? 'none' : 'default' }} />
                theme
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup >
              <DropdownMenuItem onClick={makelanguage}>
                <Languages />
                language
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuSub onOpenChange={() => { setHoveredBill(true) }}>
                <DropdownMenuSubTrigger >
                  <CreditCardIcon
                  />
                  Billing
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent className="w-48 shadow-lg">
                    <DropdownMenuItem asChild>
                      <a href="/BillingUsers" className="w-full h-full cursor-pointer block">
                        {language === 'english' ? 'View all orders' : 'عرض جميع الطلبات'}
                      </a>
                    </DropdownMenuItem>
                    {!ordersloading ?
                      orders.map((order,index) => {
                        return (
                          <DropdownMenuItem key={index} asChild>
                            <div className={'flex justify-between'}>
                            <p>{order.username}</p>
                            <p>{order.amount}$</p>
                            </div>
                          </DropdownMenuItem>

                        );
                      }) : [1, 2, 3].map((i, index) => {
                        return (
                          <DropdownMenuItem key={index} asChild>
                            <div className={'flex justify-between'}>
                            <Skeleton className="h-2 w-9 rounded-3xl" />
                            <Skeleton className="h-2 w-6 rounded-3xl" />
                            </div>
                          </DropdownMenuItem>
                        );
                      })
                    }
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuSub onOpenChange={() => { setHoveredNotif(true) }} >
                <DropdownMenuSubTrigger >
                  <BellIcon
                  />
                  Notifications
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent className="w-48 shadow-lg">
                    <DropdownMenuItem asChild>
                      <a href="/NewUserNotifications" className="w-full h-full cursor-pointer block">
                        {language === 'english' ? 'View all new users' : 'عرض جميع المستخدمين الجدد'}
                      </a>
                    </DropdownMenuItem>
                    {!NewUsersloading ?
                      NewUsers.map((user,index) => {
                        return (
                          <DropdownMenuItem key={index} asChild>
                            <div className={'flex justify-between'}>
                            <p>{user.username}</p>
                            <p>{user.date}$</p>
                            </div>
                          </DropdownMenuItem>
                        );
                      }) : [1, 2, 3].map((i, index) => {
                        return (
                          <DropdownMenuItem key={index} asChild>
                            <div className={'flex justify-between'}>
                            <Skeleton className="h-2 w-9 rounded-3xl" />
                            <Skeleton className="h-2 w-6 rounded-3xl" />
                            </div>
                          </DropdownMenuItem>
                        );
                      })
                    }
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOutIcon
              />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
