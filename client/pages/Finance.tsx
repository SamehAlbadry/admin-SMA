import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Sample income data for BI-like dashboard (USD)
// Organized by year -> months; daily data is generated from monthly totals
const incomeData: Record<number, { month: string; value: number }[]> = {
  2022: [
    { month: "Jan", value: 4800 },
    { month: "Feb", value: 5100 },
    { month: "Mar", value: 5300 },
    { month: "Apr", value: 5400 },
    { month: "May", value: 5600 },
    { month: "Jun", value: 5800 },
    { month: "Jul", value: 5700 },
    { month: "Aug", value: 5800 },
    { month: "Sep", value: 5700 },
    { month: "Oct", value: 6000 },
    { month: "Nov", value: 6100 },
    { month: "Dec", value: 6200 },
  ],
  2023: [
    { month: "Jan", value: 5800 },
    { month: "Feb", value: 6100 },
    { month: "Mar", value: 6300 },
    { month: "Apr", value: 7200 },
    { month: "May", value: 7500 },
    { month: "Jun", value: 7800 },
    { month: "Jul", value: 8100 },
    { month: "Aug", value: 8300 },
    { month: "Sep", value: 8400 },
    { month: "Oct", value: 7800 },
    { month: "Nov", value: 7900 },
    { month: "Dec", value: 8000 },
  ],
  2024: [
    { month: "Jan", value: 8900 },
    { month: "Feb", value: 9800 },
    { month: "Mar", value: 10200 },
    { month: "Apr", value: 10800 },
    { month: "May", value: 10500 },
    { month: "Jun", value: 10800 },
    { month: "Jul", value: 11400 },
    { month: "Aug", value: 11200 },
    { month: "Sep", value: 11600 },
    { month: "Oct", value: 10100 },
    { month: "Nov", value: 9800 },
    { month: "Dec", value: 9400 },
  ],
};

const years = Object.keys(incomeData).map(Number).sort();

type Period = "yearly" | "quarterly" | "monthly" | "daily";

function formatUSD(n: number) {
  return `$${n.toLocaleString()}`;
}

function toQuarters(months: { month: string; value: number }[]) {
  const map = [
    { label: "Q1", sum: months[0].value + months[1].value + months[2].value },
    { label: "Q2", sum: months[3].value + months[4].value + months[5].value },
    { label: "Q3", sum: months[6].value + months[7].value + months[8].value },
    { label: "Q4", sum: months[9].value + months[10].value + months[11].value },
  ];
  return map;
}

// Generate simple evenly distributed daily values for the selected month data
function genDaily(monthTotal: number, days = 30) {
  const avg = monthTotal / days;
  return Array.from({ length: days }, (_, i) => ({ day: i + 1, value: Math.round(avg) }));
}

export default function Finance() {
  const [year, setYear] = useState<number>(years[years.length - 1] ?? 2024);
  const [period, setPeriod] = useState<Period>("monthly");

  const months = incomeData[year] ?? [];

  const rows = useMemo(() => {
    if (period === "yearly") {
      const totals = years.map(y => ({
        label: `${y}`,
        amount: (incomeData[y] ?? []).reduce((s, m) => s + m.value, 0),
      }));
      return totals;
    }

    if (period === "quarterly") {
      return toQuarters(months).map(q => ({ label: q.label, amount: q.sum }));
    }

    if (period === "monthly") {
      return months.map(m => ({ label: m.month, amount: m.value }));
    }

    const thisMonth = months[new Date().getMonth() % months.length] ?? { value: 9000 } as any;
    return genDaily(thisMonth.value, 30).map(d => ({ label: `Day ${d.day}`, amount: d.value }));
  }, [period, months]);

  const total = useMemo(() => (period === "yearly"
    ? rows.reduce((s, r) => s + r.amount, 0)
    : months.reduce((s, m) => s + m.value, 0)
  ), [rows, months, period]);

  const avg = Math.round(rows.reduce((s, r) => s + r.amount, 0) / Math.max(rows.length, 1));
  const top = rows.reduce((p, c) => (c.amount > p.amount ? c : p), rows[0] || { label: "-", amount: 0 });

  const totalSubtitle = useMemo(() => {
    if (period === "yearly") return "Sum across all years";
    if (period === "quarterly") return `Sum for ${year}`;
    if (period === "monthly") return `Sum for ${year}`;
    const mIdx = new Date().getMonth() % Math.max(months.length, 1);
    const mLabel = months[mIdx]?.month ?? "Current Month";
    return `Approx. for ${mLabel} ${year}`;
  }, [period, year, months]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Finance</h1>
          <p className="text-muted-foreground">Income analytics for your platform</p>
        </div>
        <div className="flex gap-2">
          <Select value={String(year)} onValueChange={(v) => setYear(parseInt(v))}>
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map(y => (
                <SelectItem key={y} value={String(y)}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={period} onValueChange={(v: Period) => setPeriod(v)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yearly">Yearly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatUSD(total)}</div>
            <CardDescription>{totalSubtitle}</CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Average ({period})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatUSD(avg)}</div>
            <CardDescription>Across {rows.length} {period}</CardDescription>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Top Period</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{top ? formatUSD(top.amount) : '-'}</div>
            <CardDescription>{top?.label || '-'}</CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Income Details</CardTitle>
          <CardDescription>Scrollable table with {period} breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[420px] overflow-y-auto border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{r.label}</TableCell>
                    <TableCell>{formatUSD(r.amount)}</TableCell>
                    <TableCell>
                      <Badge variant={r.amount >= avg ? "default" : "secondary"}>
                        {r.amount >= avg ? "Above Avg" : "Below Avg"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
