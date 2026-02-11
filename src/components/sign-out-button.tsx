"use client";

import { LogOut } from "lucide-react";

export function SignOutButton() {
  return (
    <form action="/auth/signout" method="POST">
      <button
        type="submit"
        className="w-full flex items-center gap-2.5 px-3 py-[7px] rounded-md transition-all text-[13px] font-medium text-slate-500 hover:bg-red-50 hover:text-red-600"
      >
        <LogOut className="w-4 h-4" />
        Sign out
      </button>
    </form>
  );
}
