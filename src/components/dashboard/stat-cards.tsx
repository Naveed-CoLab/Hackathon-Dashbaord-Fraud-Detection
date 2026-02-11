"use client";

import { Card } from "@/components/ui/card";
import type { DashboardStats } from "@/lib/types";
import {
  Clock,
  ShieldAlert,
  Radio,
  CheckCircle2,
  DollarSign,
  Ban,
} from "lucide-react";

function formatCurrency(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function StatCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    {
      label: "Pending Review",
      value: stats.pendingReview.toString(),
      icon: Clock,
      accent: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      label: "Flagged Risk",
      value: stats.flagged.toString(),
      icon: ShieldAlert,
      accent: "text-red-600",
      iconBg: "bg-red-50",
    },
    {
      label: "Radar Warnings",
      value: stats.radarWarnings.toString(),
      icon: Radio,
      accent: "text-orange-600",
      iconBg: "bg-orange-50",
    },
    {
      label: "Approved",
      value: stats.approved.toString(),
      icon: CheckCircle2,
      accent: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
    {
      label: "Blocked",
      value: stats.blocked.toString(),
      icon: Ban,
      accent: "text-slate-600",
      iconBg: "bg-slate-100",
    },
    {
      label: "Total Volume",
      value: formatCurrency(stats.totalVolume, stats.currency),
      icon: DollarSign,
      accent: "text-indigo-600",
      iconBg: "bg-indigo-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => (
        <Card
          key={card.label}
          className="px-4 py-3.5 bg-white border border-slate-200/80 shadow-none hover:shadow-sm transition-shadow"
        >
          <div className="flex items-start justify-between mb-2">
            <div className={`${card.iconBg} p-1.5 rounded-md`}>
              <card.icon className={`w-3.5 h-3.5 ${card.accent}`} />
            </div>
          </div>
          <p className={`text-xl sm:text-2xl font-semibold tracking-tight ${card.accent}`}>
            {card.value}
          </p>
          <p className="text-[11px] sm:text-[12px] text-slate-500 font-medium mt-0.5 truncate">
            {card.label}
          </p>
        </Card>
      ))}
    </div>
  );
}
