export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { StatCards } from "@/components/dashboard/stat-cards";
import { TransactionTable } from "@/components/dashboard/transaction-table";
import type { Transaction, DashboardStats } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: transactions, error } = await supabase
    .from("transactions")
    .select(`
      *,
      transaction_ai_analysis!transaction_ai_analysis_transaction_id_fkey (
        risk_factor,
        explanation,
        ai_score
      )
    `)
    .order("created_at", { ascending: false });

  const txns: Transaction[] = (transactions ?? []).map((t: any) => ({
    ...t,
    ai_risk_factor: t.transaction_ai_analysis?.risk_factor ?? null,
    ai_explanation: t.transaction_ai_analysis?.explanation ?? null,
    ai_score: t.transaction_ai_analysis?.ai_score ?? null,
  }));

  const stats: DashboardStats = {
    total: txns.length,
    pendingReview: txns.filter((t) => t.status === "PENDING_REVIEW").length,
    approved: txns.filter((t) => t.status === "APPROVED").length,
    blocked: txns.filter((t) => t.status === "BLOCKED").length,
    flagged: txns.filter(
      (t) => t.ai_risk_factor === "HIGH"
    ).length,
    radarWarnings: txns.filter((t) => t.radar_warning === true).length,
    totalVolume: txns.reduce((sum, t) => sum + t.amount, 0),
    currency: txns[0]?.currency ?? "usd",
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Overview</h1>
        <p className="text-[13px] text-slate-500">
          Monitor transactions and manage risk alerts with Guardian AI.
        </p>
      </div>

      {/* Stat Cards */}
      <StatCards stats={stats} />

      {/* Transaction Table + Review Panel */}
      <TransactionTable transactions={txns} />

      {/* Error display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
          Failed to load transactions: {error.message}
        </div>
      )}
    </div>
  );
}
