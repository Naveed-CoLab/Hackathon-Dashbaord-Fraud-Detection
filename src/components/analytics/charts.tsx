"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from "@/lib/types";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  primary: "#6366f1",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#3b82f6",
  purple: "#8b5cf6",
  pink: "#ec4899",
  teal: "#14b8a6",
};

export function RevenueOverTimeChart({ transactions }: { transactions: Transaction[] }) {
  // Group by date
  const revenueByDate = transactions.reduce((acc, t) => {
    const date = new Date(t.created_at || "").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!acc[date]) acc[date] = 0;
    acc[date] += t.amount / 100;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(revenueByDate)
    .map(([date, revenue]) => ({ date, revenue }))
    .slice(-10);

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Revenue Over Time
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
              formatter={(value) => [`$${Number(value || 0).toFixed(2)}`, "Revenue"]}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke={COLORS.primary}
              strokeWidth={2}
              dot={{ fill: COLORS.primary, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function TransactionVolumeChart({ transactions }: { transactions: Transaction[] }) {
  // Group by date
  const volumeByDate = transactions.reduce((acc, t) => {
    const date = new Date(t.created_at || "").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!acc[date]) acc[date] = 0;
    acc[date]++;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(volumeByDate)
    .map(([date, count]) => ({ date, count }))
    .slice(-10);

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Transaction Volume
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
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
            <Bar dataKey="count" fill={COLORS.info} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function TransactionsByStatusChart({ transactions }: { transactions: Transaction[] }) {
  const statusCounts = transactions.reduce((acc, t) => {
    const status = t.status || "Unknown";
    if (!acc[status]) acc[status] = 0;
    acc[status]++;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const statusColors: Record<string, string> = {
    APPROVED: COLORS.success,
    PENDING_REVIEW: COLORS.warning,
    BLOCKED: COLORS.danger,
    REFUNDED: COLORS.info,
  };

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Transactions by Status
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
                `${(name || "").replace("_", " ")}: ${((percent || 0) * 100).toFixed(0)}%`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={statusColors[entry.name] || COLORS.primary}
                />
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
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function CardBrandDistributionChart({ transactions }: { transactions: Transaction[] }) {
  const brandCounts = transactions
    .filter((t) => t.card_brand)
    .reduce((acc, t) => {
      const brand = t.card_brand || "Unknown";
      if (!acc[brand]) acc[brand] = 0;
      acc[brand]++;
      return acc;
    }, {} as Record<string, number>);

  const data = Object.entries(brandCounts).map(([brand, count]) => ({
    brand,
    count,
  }));

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Card Brand Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="brand"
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
            <Bar dataKey="count" fill={COLORS.purple} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RiskDistributionChart({ transactions }: { transactions: Transaction[] }) {
  const riskCounts = transactions
    .filter((t) => t.ai_risk_factor)
    .reduce((acc, t) => {
      const risk = t.ai_risk_factor || "Unknown";
      if (!acc[risk]) acc[risk] = 0;
      acc[risk]++;
      return acc;
    }, {} as Record<string, number>);

  const data = [
    { name: "Low", value: riskCounts.LOW || 0 },
    { name: "Medium", value: riskCounts.MEDIUM || 0 },
    { name: "High", value: riskCounts.HIGH || 0 },
  ];

  const riskColors = [COLORS.success, COLORS.warning, COLORS.danger];

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Guardian Risk Distribution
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
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={riskColors[index]} />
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
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function TopCustomersChart({ transactions }: { transactions: Transaction[] }) {
  const customerSpending = transactions
    .filter((t) => t.customer_email)
    .reduce((acc, t) => {
      const email = t.customer_email || "Unknown";
      if (!acc[email]) acc[email] = 0;
      acc[email] += t.amount / 100;
      return acc;
    }, {} as Record<string, number>);

  const data = Object.entries(customerSpending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([email, spending]) => ({
      customer: email.split("@")[0],
      spending,
    }));

  return (
    <Card className="bg-white border border-slate-200/80 shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-[14px] font-semibold text-slate-900">
          Top Customers by Spending
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
            />
            <YAxis
              type="category"
              dataKey="customer"
              tick={{ fill: "#64748b", fontSize: 11 }}
              stroke="#cbd5e1"
              width={100}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value) => [`$${Number(value || 0).toFixed(2)}`, "Spending"]}
            />
            <Bar dataKey="spending" fill={COLORS.teal} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
