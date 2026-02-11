"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Transaction } from "@/lib/types";
import { ReviewPanel } from "./review-panel";
import { Inbox } from "lucide-react";

function getRiskBadgeClasses(level: string | null) {
  switch (level) {
    case "highest":
      return "bg-red-50 text-red-700 border-red-200";
    case "elevated":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "normal":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    default:
      return "bg-slate-50 text-slate-500 border-slate-200";
  }
}

function getAIRiskBadgeClasses(factor: string | null) {
  switch (factor?.toUpperCase()) {
    case "HIGH":
      return "bg-red-50 text-red-700 border-red-200";
    case "MEDIUM":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "LOW":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    default:
      return "bg-slate-50 text-slate-400 border-slate-200";
  }
}

function getStatusBadgeClasses(status: string) {
  switch (status) {
    case "PENDING_REVIEW":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "APPROVED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "BLOCKED":
      return "bg-red-50 text-red-700 border-red-200";
    case "REFUNDED":
      return "bg-blue-50 text-blue-700 border-blue-200";
    default:
      return "bg-slate-50 text-slate-600 border-slate-200";
  }
}

function formatStatus(status: string) {
  return status
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" ");
}

function formatRiskLevel(level: string | null) {
  if (!level) return "N/A";
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function getAvatarColor(name: string | null) {
  const colors = [
    "bg-violet-100 text-violet-700",
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-cyan-100 text-cyan-700",
    "bg-indigo-100 text-indigo-700",
    "bg-teal-100 text-teal-700",
    "bg-orange-100 text-orange-700",
    "bg-pink-100 text-pink-700",
  ];
  const code = (name ?? "?").charCodeAt(0);
  return colors[code % colors.length];
}

function getInitials(name: string | null, email: string | null) {
  if (name) {
    return name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return "??";
}

function getRiskScoreClasses(score: number | null) {
  if (score === null) return "bg-slate-50 text-slate-500 ring-1 ring-slate-200";
  if (score >= 75) return "bg-red-50 text-red-700 ring-1 ring-red-200";
  if (score >= 40) return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
  return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
}

function formatCurrency(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TransactionTable({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(transactions[0] ?? null);

  if (transactions.length === 0) {
    return (
      <Card className="bg-white border border-slate-200/80 shadow-none">
        <CardContent className="flex flex-col items-center justify-center py-16 text-slate-400">
          <Inbox className="w-10 h-10 mb-3" />
          <p className="text-sm font-medium">No transactions yet</p>
          <p className="text-xs mt-1">
            Transactions will appear here once payments are processed.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      {/* Transaction Table */}
      <Card className="xl:col-span-2 bg-white border border-slate-200/80 shadow-none overflow-hidden">
        <CardHeader className="px-4 sm:px-5 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <CardTitle className="text-[14px] font-semibold text-slate-900">
              Recent Transactions
            </CardTitle>
            <span className="text-[12px] text-slate-400 font-medium">
              {transactions.length} total
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50 hover:bg-slate-50/50 border-b border-slate-100">
                  <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9 pl-5">
                    Customer
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9">
                    Amount
                  </TableHead>
                  <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9">
                    Date
                  </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9 text-center">
                  Guardian Risk
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9 text-center">
                  Guardian Score
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider h-9 text-center pr-5">
                  Status
                </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((txn) => (
                  <TableRow
                    key={txn.id}
                    onClick={() => setSelectedTransaction(txn)}
                    className={`cursor-pointer transition-colors border-b border-slate-50 ${
                      selectedTransaction?.id === txn.id
                        ? "bg-indigo-50/50"
                        : "hover:bg-slate-50/50"
                    }`}
                  >
                    <TableCell className="pl-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="w-7 h-7 shrink-0">
                          <AvatarFallback
                            className={`${getAvatarColor(txn.customer_name)} text-[10px] font-semibold`}
                          >
                            {getInitials(txn.customer_name, txn.customer_email)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <span className="font-medium text-[13px] text-slate-900 block leading-tight truncate">
                            {txn.customer_name ?? "Unknown"}
                          </span>
                          <span className="text-[11px] text-slate-400 truncate block">
                            {txn.customer_email ?? "—"}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <span className="font-semibold text-[13px] text-slate-900">
                        {formatCurrency(txn.amount, txn.currency)}
                      </span>
                    </TableCell>
                    <TableCell className="py-3">
                      <span className="text-[12px] text-slate-500">
                        {formatDate(txn.created_at)}
                      </span>
                    </TableCell>
                  <TableCell className="text-center py-3">
                    <Badge
                      variant="outline"
                      className={`${getAIRiskBadgeClasses(txn.ai_risk_factor || null)} text-[11px] font-medium px-2 py-0.5`}
                    >
                      {txn.ai_risk_factor ?? "—"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center py-3">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-[11px] font-bold ${getRiskScoreClasses(txn.ai_score || null)}`}
                    >
                      {txn.ai_score ?? "—"}
                    </span>
                  </TableCell>
                  <TableCell className="text-center pr-5 py-3">
                      <Badge
                        variant="outline"
                        className={`${getStatusBadgeClasses(txn.status)} text-[11px] font-medium px-2 py-0.5`}
                      >
                        {formatStatus(txn.status)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-slate-100">
            {transactions.map((txn) => (
              <button
                key={txn.id}
                onClick={() => setSelectedTransaction(txn)}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  selectedTransaction?.id === txn.id
                    ? "bg-indigo-50/50"
                    : "hover:bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback
                        className={`${getAvatarColor(txn.customer_name)} text-[9px] font-semibold`}
                      >
                        {getInitials(txn.customer_name, txn.customer_email)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-[13px] font-medium text-slate-900 truncate">
                      {txn.customer_name ?? txn.customer_email ?? "Unknown"}
                    </span>
                  </div>
                  <span className="text-[13px] font-semibold text-slate-900">
                    {formatCurrency(txn.amount, txn.currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] text-slate-400">
                    {formatDate(txn.created_at)}
                  </span>
                  <Badge
                    variant="outline"
                    className={`${getStatusBadgeClasses(txn.status)} text-[10px] font-medium px-1.5 py-0`}
                  >
                    {formatStatus(txn.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="text-slate-500">Risk:</span>
                  <Badge
                    variant="outline"
                    className={`${getAIRiskBadgeClasses(txn.ai_risk_factor ?? null)} text-[10px] font-medium px-1.5 py-0`}
                  >
                    {txn.ai_risk_factor ?? "—"}
                  </Badge>
                  <span className="text-slate-400">Score:</span>
                  <span className="text-slate-700 font-semibold">
                    {txn.ai_score ?? "—"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Review Panel */}
      <ReviewPanel transaction={selectedTransaction} />
    </div>
  );
}
