import { createClient } from "@/lib/supabase/server";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MobileSidebarToggle } from "@/components/mobile-sidebar";
import { Sidebar } from "@/components/sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = user?.email ?? "admin@pixelperfect.com";
  const initials = email.split("@")[0].slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* Desktop Sidebar - hidden on mobile */}
      <div className="hidden lg:block fixed h-full z-20">
        <Sidebar initials={initials} email={email} />
      </div>

      {/* Main Content */}
      <div className="lg:ml-[240px]">
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            {/* Mobile menu toggle */}
            <MobileSidebarToggle>
              <Sidebar initials={initials} email={email} />
            </MobileSidebarToggle>

            <h2 className="text-[14px] sm:text-[15px] font-semibold text-slate-900">
              Transaction Review
            </h2>
            <span className="text-xs text-slate-400 font-normal hidden sm:inline">
              Guardian AI Dashboard
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 h-8 w-8"
            >
              <Search className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 h-8 w-8 relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <div className="ml-2">
              <Avatar className="w-7 h-7">
                <AvatarFallback className="bg-indigo-100 text-indigo-700 text-[10px] font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 max-w-[1400px]">{children}</main>
      </div>
    </div>
  );
}
