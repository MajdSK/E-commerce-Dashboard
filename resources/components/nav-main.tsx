import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar"
import {DropdownMenuSeparator} from "./ui/dropdown-menu"
import {useLanguage} from "../js/context/language-context"
export function NavMain({
  items,
  handleMenuClick,
}: {
  items: {
    title: string
    arabicName: string
    englishName: string
    url: string
    icon?: React.ReactNode
    isActive: boolean
  }[]
  handleMenuClick: Function
}) {
  const {makelanguage, language, setlanguage} = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string ;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
  return (
    <SidebarGroup>
      <SidebarGroupLabel>
        <span className="inline rtl:hidden">Dashboard pages</span>
        <span className="hidden rtl:inline">صفحات لوحة التحكم</span></SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const routePath = `${item.url.trim()}`;
          return (
            <SidebarMenuItem key={item.title}>
                <SidebarMenuButton tooltip={( language === 'english') ? item.englishName : item.arabicName} to={(item.title === 'Dashboard') ? '' : routePath} onClick={() => handleMenuClick(item.title)} isActive={item.isActive}>
                  {item.icon}
                  {( language === 'english') ? item.englishName : item.arabicName}
                </SidebarMenuButton>
                <DropdownMenuSeparator />
            </SidebarMenuItem>
        );
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
