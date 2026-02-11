"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShieldAlert,
  BarChart3,
  Settings,
  Store,
  HelpCircle,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SignOutButton } from "@/components/sign-out-button";

const sidebarLinks = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Risk Analysis", href: "/dashboard/risk-analysis", icon: ShieldAlert },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
];

const bottomLinks = [
  { label: "Settings", href: "/dashboard", icon: Settings },
  { label: "Help", href: "/dashboard", icon: HelpCircle },
];

export function Sidebar({
  initials,
  email,
}: {
  initials: string;
  email: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] bg-white border-r border-slate-200/80 flex flex-col h-full">
      {/* Logo */}
      <div className="h-14 px-5 flex items-center gap-2.5 border-b border-slate-100">
        <div className="w-7 h-7 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-md flex items-center justify-center">
          <Store className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-semibold text-[15px] text-slate-900 tracking-tight">
          Guardian AI
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-3 space-y-0.5">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link key={link.label} href={link.href}>
              <div
                className={`flex items-center gap-2.5 px-3 py-[7px] rounded-md transition-all text-[13px] font-medium ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Links */}
      <div className="px-3 pb-2 space-y-0.5">
        {bottomLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            <div className="flex items-center gap-2.5 px-3 py-[7px] rounded-md transition-all text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900">
              <link.icon className="w-4 h-4" />
              {link.label}
            </div>
          </Link>
        ))}
        <SignOutButton />
      </div>

      <Separator />

      {/* User */}
      <div className="p-3">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <Avatar className="w-7 h-7">
            <AvatarFallback className="bg-indigo-100 text-indigo-700 text-[10px] font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-slate-900 truncate leading-tight">
              Store Admin
            </p>
            <p className="text-[11px] text-slate-400 truncate">{email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
