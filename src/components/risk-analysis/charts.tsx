"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Transaction } from "@/lib/types";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const COLORS = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#10b981",
  primary: "#6366f1",
};

export function RiskFactorPieChart({ transactions }: { transactions: Transaction[] }) {
  const riskCounts = transactions
    .filter((t) => t.ai_risk_factor)
    .reduce((acc, t) => {
      const risk = t.ai_risk_factor || "Unknown";
      if (!acc[risk]) acc[risk] = 0;
      acc[risk]++;
      return acc;
    }, {} as Record<string, number>);

  const data = [
    { name: "Low Risk", value: riskCounts.LOW || 0, color: COLORS.low },
    { name: "Medium Risk", value: riskCounts.MEDIUM || 0, color: COLORS.medium },
    { name: "High Risk", value: riskCounts.HIGH || 0, color: COLORS.high },
  ].filter((d) => d.value > 0);

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Risk Factor Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name || ""}: ${((percent || 0) * 100).toFixed(0)}%`
              }
              outerRadius={90}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: "12px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function AIRiskScoreDistribution({ transactions }: { transactions: Transaction[] }) {
  const scoreRanges = transactions
    .filter((t) => t.ai_score !== null)
    .reduce((acc, t) => {
      const score = t.ai_score || 0;
      const range =
        score < 20 ? "0-20" :
        score < 40 ? "20-40" :
        score < 60 ? "40-60" :
        score < 80 ? "60-80" : "80-100";
      if (!acc[range]) acc[range] = 0;
      acc[range]++;
      return acc;
    }, {} as Record<string, number>);

  const data = [
    { range: "0-20", count: scoreRanges["0-20"] || 0 },
    { range: "20-40", count: scoreRanges["20-40"] || 0 },
    { range: "40-60", count: scoreRanges["40-60"] || 0 },
    { range: "60-80", count: scoreRanges["60-80"] || 0 },
    { range: "80-100", count: scoreRanges["80-100"] || 0 },
  ];

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Guardian Score Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="range"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="count" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RiskTrendOverTime({ transactions }: { transactions: Transaction[] }) {
  const riskByDate = transactions
    .filter((t) => t.ai_risk_factor && t.created_at)
    .reduce((acc, t) => {
      const date = new Date(t.created_at || "").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      if (!acc[date]) acc[date] = { date, low: 0, medium: 0, high: 0 };
      
      if (t.ai_risk_factor === "LOW") acc[date].low++;
      else if (t.ai_risk_factor === "MEDIUM") acc[date].medium++;
      else if (t.ai_risk_factor === "HIGH") acc[date].high++;
      
      return acc;
    }, {} as Record<string, { date: string; low: number; medium: number; high: number }>);

  const data = Object.values(riskByDate).slice(-10);

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none lg:col-span-2">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Risk Trend Over Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="date"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="line"
              wrapperStyle={{ fontSize: "12px" }}
            />
            <Line
              type="monotone"
              dataKey="low"
              stroke={COLORS.low}
              strokeWidth={2}
              name="Low Risk"
              dot={{ fill: COLORS.low, r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="medium"
              stroke={COLORS.medium}
              strokeWidth={2}
              name="Medium Risk"
              dot={{ fill: COLORS.medium, r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="high"
              stroke={COLORS.high}
              strokeWidth={2}
              name="High Risk"
              dot={{ fill: COLORS.high, r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RiskScoreComparison({ transactions }: { transactions: Transaction[] }) {
  const data = transactions
    .filter((t) => t.ai_score !== null && t.amount)
    .slice(0, 50)
    .map((t) => ({
      amount: t.amount / 100,
      riskScore: t.ai_score,
      risk: t.ai_risk_factor,
    }));

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Guardian Score vs Transaction Amount
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              dataKey="amount"
              name="Amount"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
              label={{ value: "Amount ($)", position: "insideBottom", offset: -5, fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="riskScore"
              name="Risk Score"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
              label={{ value: "Guardian Score", angle: -90, position: "insideLeft", fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              cursor={{ strokeDasharray: "3 3" }}
              formatter={(value, name) => [
                name === "amount" ? `$${Number(value || 0).toFixed(2)}` : value,
                name === "amount" ? "Amount" : "Guardian Score",
              ]}
            />
            <Scatter name="Transactions" data={data} fill={COLORS.primary} />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function CountryRiskAnalysis({ transactions }: { transactions: Transaction[] }) {
  const countryRisk = transactions
    .filter((t) => t.ip_country && t.ai_risk_factor)
    .reduce((acc, t) => {
      const country = t.ip_country || "Unknown";
      if (!acc[country]) acc[country] = { low: 0, medium: 0, high: 0 };
      
      if (t.ai_risk_factor === "LOW") acc[country].low++;
      else if (t.ai_risk_factor === "MEDIUM") acc[country].medium++;
      else if (t.ai_risk_factor === "HIGH") acc[country].high++;
      
      return acc;
    }, {} as Record<string, { low: number; medium: number; high: number }>);

  const data = Object.entries(countryRisk)
    .map(([country, risks]) => ({
      country,
      ...risks,
    }))
    .slice(0, 8);

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Risk by Country
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="country"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="square"
              wrapperStyle={{ fontSize: "12px" }}
            />
            <Bar dataKey="low" fill={COLORS.low} stackId="a" name="Low Risk" />
            <Bar dataKey="medium" fill={COLORS.medium} stackId="a" name="Medium Risk" />
            <Bar dataKey="high" fill={COLORS.high} stackId="a" name="High Risk" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function HighRiskTransactionsTable({ transactions }: { transactions: Transaction[] }) {
  const highRiskTransactions = transactions
    .filter((t) => t.ai_risk_factor === "HIGH")
    .slice(0, 10);

  if (highRiskTransactions.length === 0) {
    return (
      <Card className="bg-white border border-slate-200/80 shadow-none">
        <CardHeader>
          <CardTitle className="text-[14px] font-semibold text-slate-900">
            High Risk Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500 text-center py-8">
            No high-risk transactions found
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader>
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          High Risk Transactions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="text-left py-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Amount
                </th>
                  <th className="text-center py-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Guardian Score
                </th>
                <th className="text-left py-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="text-center py-2 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {highRiskTransactions.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-b border-slate-50 hover:bg-slate-50/50"
                >
                  <td className="py-3 px-3">
                    <div className="text-[13px] font-medium text-slate-900">
                      {txn.customer_name || "Unknown"}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {txn.customer_email}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-[13px] font-semibold text-slate-900">
                    ${(txn.amount / 100).toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[11px] font-bold bg-red-50 text-red-700 ring-1 ring-red-200">
                      {txn.ai_score ?? "—"}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[12px] text-slate-600 max-w-xs truncate">
                    {txn.ai_explanation || "—"}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Badge
                      variant="outline"
                      className="bg-red-50 text-red-700 border-red-200 text-[11px] font-medium px-2 py-0.5"
                    >
                      HIGH
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
