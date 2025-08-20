"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Building2,
  Users,
  CircleDollarSign,
  BarChart3,
  UserCircle,
  LogOut,
  Wallet,
} from "lucide-react";
import { useAuth, UserRole } from "@/hooks/use-auth";
import { Button } from "../ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ['Super Admin', 'Admin', 'Branch Manager', 'Finance Officer', 'HR Officer', 'Auditor'] },
  { href: "/branches", icon: Building2, label: "Branches", roles: ['Super Admin', 'Admin', 'Auditor'] },
  { href: "/staff", icon: Users, label: "Staff", roles: ['Super Admin', 'Admin', 'HR Officer', 'Branch Manager'] },
  { href: "/finance", icon: CircleDollarSign, label: "Finance", roles: ['Super Admin', 'Admin', 'Finance Officer', 'Auditor'] },
  { href: "/reports", icon: BarChart3, label: "Reports", roles: ['Super Admin', 'Admin', 'Auditor', 'Finance Officer'] },
];

export function MainSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const userRole: UserRole = user?.role || 'Branch Manager';

  const filteredNavItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
           <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
             <Wallet className="h-6 w-6" />
           </div>
          <span className="font-semibold text-lg group-data-[collapsible=icon]:hidden">
            Clarity Financials
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {filteredNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="border-t -mx-2 pt-2">
            <SidebarMenu>
                <SidebarMenuItem>
                     <Link href="/profile" passHref>
                        <SidebarMenuButton isActive={pathname.startsWith("/profile")} >
                           <UserCircle className="h-5 w-5" />
                           <span>Profile</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={logout}>
                       <LogOut className="h-5 w-5" />
                       <span>Logout</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
