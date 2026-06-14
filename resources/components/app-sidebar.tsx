"use client"

import * as React from "react"

import { NavMain } from "./nav-main"
import { NavUser } from "./nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "./ui/sidebar"


export function AppSidebar({  data, handleMenuClick, handleThemeChange , ...props }: React.ComponentProps<typeof Sidebar> & {data: any
  handleMenuClick: Function
  handleThemeChange: Function
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={data.navMain} handleMenuClick={handleMenuClick} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} handleThemeChange={handleThemeChange} />
      </SidebarFooter>
    </Sidebar>
  )
}
