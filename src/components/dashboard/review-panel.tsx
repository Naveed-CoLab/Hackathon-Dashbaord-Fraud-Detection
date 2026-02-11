"use client";

import { useState, useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import type { Transaction } from "@/lib/types";
import {
  ShieldCheck,
  CreditCard,
  DollarSign,
  AlertTriangle,
  Flame,
  CheckCircle2,
  XCircle,
  RotateCcw,
  MapPin,
  Hash,
  Globe,
  Phone,
  Zap,
  Calendar,
  Brain,
  Loader2,
} from "lucide-react";
import {
  approveTransaction,
  refundTransaction,
  blockTransaction,
} from "@/app/actions/transaction-actions";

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

function formatCurrency(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

function formatRiskLevel(level: string | null) {
  if (!level) return "N/A";
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ReviewPanel({
  transaction,
}: {
  transaction: Transaction | null;
}) {
  const [actionTaken, setActionTaken] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleApprove = () => {
    if (!transaction) return;
    setError(null);
    startTransition(async () => {
      const result = await approveTransaction(transaction.id);
      if (result.success) {
        setActionTaken("Approved");
      } else {
        setError(result.error || "Failed to approve transaction");
      }
    });
  };

  const handleRefund = () => {
    if (!transaction) return;
    setError(null);
    startTransition(async () => {
      const result = await refundTransaction(transaction.id);
      if (result.success) {
        setActionTaken("Refunded");
      } else {
        setError(result.error || "Failed to refund transaction");
      }
    });
  };

  const handleBlock = () => {
    if (!transaction) return;
    setError(null);
    startTransition(async () => {
      const result = await blockTransaction(transaction.id);
      if (result.success) {
        setActionTaken("Blocked");
      } else {
        setError(result.error || "Failed to block transaction");
      }
    });
  };

  if (!transaction) {
    return (
      <Card className="bg-white border border-slate-200/80 shadow-none">
        <CardContent className="flex items-center justify-center h-64 text-slate-400">
          <p className="text-sm">Select a transaction to review</p>
        </CardContent>
      </Card>
    );
  }

  const countryMismatch =
    transaction.card_country &&
    transaction.ip_country &&
    transaction.card_country !== transaction.ip_country;

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="px-4 sm:px-5 py-4 border-b border-slate-100">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Transaction Details
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 sm:px-5 py-4 space-y-4">
        {/* Customer Info */}
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 shrink-0">
            <AvatarFallback
              className={`${getAvatarColor(transaction.customer_name)} text-xs font-semibold`}
            >
              {getInitials(transaction.customer_name, transaction.customer_email)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="font-semibold text-[14px] text-slate-900 truncate">
              {transaction.customer_name ?? "Unknown Customer"}
            </h3>
            <p className="text-[12px] text-slate-500 truncate">
              {transaction.customer_email ?? "No email"}
            </p>
          </div>
        </div>

        <Separator className="bg-slate-100" />

        {/* Details */}
        <div className="space-y-2.5">
          <DetailRow
            icon={<Hash className="w-3.5 h-3.5" />}
            label="Payment Intent"
            value={
              <span className="font-mono text-[11px] truncate max-w-[140px] block text-right">
                {transaction.payment_intent_id}
              </span>
            }
          />
          <DetailRow
            icon={<DollarSign className="w-3.5 h-3.5" />}
            label="Amount"
            value={
              <span className="font-semibold text-slate-900">
                {formatCurrency(transaction.amount, transaction.currency)}
              </span>
            }
          />
          <DetailRow
            icon={<CreditCard className="w-3.5 h-3.5" />}
            label="Card"
            value={
              transaction.card_brand
                ? `${transaction.card_brand} •••• ${transaction.card_last4 ?? "?"}`
                : "—"
            }
          />
          {transaction.card_funding && (
            <DetailRow
              icon={<Zap className="w-3.5 h-3.5" />}
              label="Card Type"
              value={
                transaction.card_funding.charAt(0).toUpperCase() +
                transaction.card_funding.slice(1)
              }
            />
          )}
          <DetailRow
            icon={<Calendar className="w-3.5 h-3.5" />}
            label="Date"
            value={
              <span className="text-[12px]">
                {formatDate(transaction.created_at)}
              </span>
            }
          />

          <Separator className="bg-slate-100" />

          {transaction.billing_country && (
            <DetailRow
              icon={<MapPin className="w-3.5 h-3.5" />}
              label="Billing Country"
              value={transaction.billing_country}
            />
          )}
          {transaction.card_country && (
            <DetailRow
              icon={<CreditCard className="w-3.5 h-3.5" />}
              label="Card Country"
              value={transaction.card_country}
            />
          )}
          {transaction.ip_country && (
            <DetailRow
              icon={<Globe className="w-3.5 h-3.5" />}
              label="IP Country"
              value={transaction.ip_country}
            />
          )}
          {transaction.customer_phone && (
            <DetailRow
              icon={<Phone className="w-3.5 h-3.5" />}
              label="Phone"
              value={transaction.customer_phone}
            />
          )}

          <Separator className="bg-slate-100" />

          {/* Guardian Analysis */}
          <DetailRow
            icon={<Brain className="w-3.5 h-3.5" />}
            label="Risk Level"
            value={
              <Badge
                variant="outline"
                className={`${getAIRiskBadgeClasses(transaction.ai_risk_factor || null)} text-[11px] font-medium px-2 py-0`}
              >
                {transaction.ai_risk_factor ?? "Pending"}
              </Badge>
            }
          />
          <DetailRow
            icon={<Brain className="w-3.5 h-3.5" />}
            label="Guardian Score"
            value={
              <span className="font-bold text-slate-900">
                {transaction.ai_score ?? "—"}
                {transaction.ai_score !== null && (
                  <span className="text-slate-400 font-normal">/100</span>
                )}
              </span>
            }
          />
          
          {transaction.ai_explanation && (
            <div className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 mt-1">
              <div className="flex items-start gap-2">
                <Brain className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide mb-1">
                    Guardian Analysis
                  </p>
                  <p className="text-[12px] text-slate-600 leading-relaxed">
                    {transaction.ai_explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Warnings */}
          {transaction.radar_warning && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-md px-3 py-2 mt-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="text-[12px] text-amber-700 font-medium">
                Radar Warning Triggered
              </span>
            </div>
          )}
          {countryMismatch && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span className="text-[12px] text-red-700 font-medium">
                Country Mismatch: Card ({transaction.card_country}) vs IP (
                {transaction.ip_country})
              </span>
            </div>
          )}
        </div>

        <Separator className="bg-slate-100" />

        {/* Action Buttons */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-[12px] px-3 py-2 rounded-lg">
            {error}
          </div>
        )}
        
        {/* Show status if action already taken */}
        {(transaction.status === "APPROVED" || 
          transaction.status === "REFUNDED" || 
          transaction.status === "BLOCKED") && !actionTaken ? (
          <div className={`rounded-lg p-4 text-center ${
            transaction.status === "APPROVED" ? "bg-emerald-50 border border-emerald-200" :
            transaction.status === "REFUNDED" ? "bg-amber-50 border border-amber-200" :
            "bg-red-50 border border-red-200"
          }`}>
            {transaction.status === "APPROVED" && (
              <>
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-1.5" />
                <p className="text-[13px] font-semibold text-emerald-900">
                  Transaction Approved
                </p>
                <p className="text-[11px] text-emerald-700 mt-1">
                  Customer has been notified via email
                </p>
              </>
            )}
            {transaction.status === "REFUNDED" && (
              <>
                <RotateCcw className="w-6 h-6 text-amber-600 mx-auto mb-1.5" />
                <p className="text-[13px] font-semibold text-amber-900">
                  Refund Initiated
                </p>
                <p className="text-[11px] text-amber-700 mt-1">
                  Customer notified - Refund will appear in 10 business days
                </p>
              </>
            )}
            {transaction.status === "BLOCKED" && (
              <>
                <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1.5" />
                <p className="text-[13px] font-semibold text-red-900">
                  Transaction Blocked
                </p>
                <p className="text-[11px] text-red-700 mt-1">
                  Security alert sent to customer
                </p>
              </>
            )}
          </div>
        ) : actionTaken ? (
          <div className="bg-slate-50 rounded-lg p-4 text-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1.5" />
            <p className="text-[13px] font-medium text-slate-900">
              Transaction {actionTaken}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Email notification sent to customer
            </p>
            <button
              onClick={() => {
                setActionTaken(null);
                setError(null);
              }}
              className="text-[12px] text-indigo-600 hover:text-indigo-700 mt-2 font-medium"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <Button
              className="w-full justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-medium h-9 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleApprove}
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              Approve Transaction
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="justify-center gap-1.5 border-slate-200 text-slate-700 hover:bg-slate-50 text-[13px] font-medium h-9 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleRefund}
                disabled={isPending}
              >
                {isPending ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RotateCcw className="w-3.5 h-3.5" />
                )}
                Refund
              </Button>
              <Button
                variant="outline"
                className="justify-center gap-1.5 border-red-200 text-red-700 hover:bg-red-50 text-[13px] font-medium h-9 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleBlock}
                disabled={isPending}
              >
                {isPending ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" />
                )}
                Block
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between text-[13px] gap-2">
      <div className="flex items-center gap-2 text-slate-400 shrink-0">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-slate-700 text-right min-w-0">{value}</div>
    </div>
  );
}
