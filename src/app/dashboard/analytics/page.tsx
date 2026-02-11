export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TransactionVolumeChart,
  TransactionsByStatusChart,
  RiskDistributionChart,
  RevenueOverTimeChart,
  TopCustomersChart,
  CardBrandDistributionChart,
} from "@/components/analytics/charts";
import type { Transaction } from "@/lib/types";
import { TrendingUp, DollarSign, Activity, Users } from "lucide-react";

export default async function AnalyticsPage() {
  const supabase = await createClient();

  const { data: transactions } = await supabase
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

  // Calculate key metrics
  const totalRevenue = txns.reduce((sum, t) => sum + t.amount, 0);
  const avgTransactionValue = txns.length > 0 ? totalRevenue / txns.length : 0;
  const uniqueCustomers = new Set(txns.map((t) => t.customer_email)).size;
  const completedTransactions = txns.filter((t) => t.status === "APPROVED" || t.status === "Completed").length;

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Analytics</h1>
        <p className="text-[13px] text-slate-500">
          Comprehensive insights into your transaction data and trends.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Total Revenue
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  ${(totalRevenue / 100).toLocaleString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Avg Transaction
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  ${(avgTransactionValue / 100).toFixed(2)}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Total Transactions
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {txns.length}
                </p>
              </div>
              <div className="w-10 h-10 bg-violet-50 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-violet-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Unique Customers
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {uniqueCustomers}
                </p>
              </div>
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RevenueOverTimeChart transactions={txns} />
        <TransactionVolumeChart transactions={txns} />
        <TransactionsByStatusChart transactions={txns} />
        <CardBrandDistributionChart transactions={txns} />
        <RiskDistributionChart transactions={txns} />
        <TopCustomersChart transactions={txns} />
      </div>
    </div>
  );
}
