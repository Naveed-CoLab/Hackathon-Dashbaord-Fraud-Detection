export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AIRiskScoreDistribution,
  RiskFactorPieChart,
  RiskTrendOverTime,
  HighRiskTransactionsTable,
  RiskScoreComparison,
  CountryRiskAnalysis,
} from "@/components/risk-analysis/charts";
import type { Transaction } from "@/lib/types";
import { ShieldAlert, AlertTriangle, ShieldCheck, TrendingDown } from "lucide-react";

export default async function RiskAnalysisPage() {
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

  // Calculate risk metrics
  const highRiskCount = txns.filter((t) => t.ai_risk_factor === "HIGH").length;
  const mediumRiskCount = txns.filter((t) => t.ai_risk_factor === "MEDIUM").length;
  const lowRiskCount = txns.filter((t) => t.ai_risk_factor === "LOW").length;
  const avgRiskScore = txns.filter((t) => t.ai_score !== null)
    .reduce((sum, t) => sum + (t.ai_score || 0), 0) / (txns.filter((t) => t.ai_score !== null).length || 1);

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Risk Analysis</h1>
        <p className="text-[13px] text-slate-500">
          Guardian-powered risk assessment and fraud detection insights.
        </p>
      </div>

      {/* Risk Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  High Risk
                </p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {highRiskCount}
                </p>
              </div>
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Medium Risk
                </p>
                <p className="text-2xl font-bold text-amber-600 mt-1">
                  {mediumRiskCount}
                </p>
              </div>
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Low Risk
                </p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">
                  {lowRiskCount}
                </p>
              </div>
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-slate-200/80 shadow-none">
          <CardContent className="pt-5 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Avg Guardian Score
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {avgRiskScore.toFixed(1)}
                </p>
              </div>
              <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RiskFactorPieChart transactions={txns} />
        <AIRiskScoreDistribution transactions={txns} />
        <RiskTrendOverTime transactions={txns} />
        <RiskScoreComparison transactions={txns} />
        <CountryRiskAnalysis transactions={txns} />
      </div>

      {/* High Risk Transactions Table */}
      <HighRiskTransactionsTable transactions={txns} />
    </div>
  );
}
