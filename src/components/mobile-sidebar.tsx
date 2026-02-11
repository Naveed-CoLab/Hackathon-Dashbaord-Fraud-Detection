"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileSidebarToggle({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Toggle Button - only visible on mobile */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden text-slate-600 hover:bg-slate-100 h-8 w-8"
        onClick={() => setOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-[240px] transform transition-transform duration-200 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full relative">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 z-50 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
          {children}
        </div>
      </div>
    </>
  );
}
