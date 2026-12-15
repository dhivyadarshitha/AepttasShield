import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download, FileText, ShieldAlert, ShieldCheck, Timer, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsoleShell } from "@/components/console-shell";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Reports & Analytics | AepttasShield Enterprise DLP" },
    { name: "description", content: "Incident trends, channel breakdowns and compliance reports for the AepttasShield DLP console." },
    { property: "og:title", content: "Reports & Analytics | AepttasShield" },
    { property: "og:description", content: "Data protection analytics: incident trends, severity mix and scheduled reports." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ReportsPage,
});

const ranges = { "7 days": 7, "14 days": 14, "30 days": 30 } as const;
type Range = keyof typeof ranges;
const base = [42, 38, 51, 47, 60, 34, 29, 45, 52, 49, 58, 63, 41, 36, 48, 55, 50, 44, 61, 57, 39, 33, 46, 53, 59, 62, 48, 43, 51, 47];
const channels = [{ name: "Email DLP", value: 312 }, { name: "Endpoint", value: 248 }, { name: "GenAI / LLM", value: 196 }, { name: "Cloud / CASB", value: 154 }, { name: "USB", value: 118 }, { name: "Web", value: 87 }];
const severity = [{ name: "Critical", value: 64, color: "var(--critical)" }, { name: "High", value: 211, color: "var(--high)" }, { name: "Medium", value: 386, color: "var(--medium)" }, { name: "Low", value: 454, color: "var(--low)" }];
const reports = [
  { name: "Weekly incident summary", type: "PDF", schedule: "Every Monday 08:00", last: "Sep 28, 2026", owner: "Administrator" },
  { name: "GDPR compliance audit", type: "PDF", schedule: "Monthly", last: "Sep 01, 2026", owner: "Compliance team" },
  { name: "Top policy violators", type: "CSV", schedule: "Daily 06:00", last: "Sep 29, 2026", owner: "A. Morgan" },
  { name: "GenAI prompt activity", type: "CSV", schedule: "Weekly", last: "Sep 27, 2026", owner: "J. Chen" },
];
const tip = { contentStyle: { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, color: "var(--foreground)" } };

function ReportsPage() {
  const [range, setRange] = useState<Range>("14 days");
  const trend = useMemo(() => base.slice(-ranges[range]).map((v, i) => ({ day: `D${i + 1}`, detected: v, blocked: Math.round(v * 0.72) })), [range]);
  const total = trend.reduce((s, d) => s + d.detected, 0);
  const blocked = trend.reduce((s, d) => s + d.blocked, 0);
  const exportCsv = () => {
    const csv = [["Day", "Detected", "Blocked"], ...trend.map((d) => [d.day, d.detected, d.blocked])].map((r) => r.join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "aepttasshield-analytics.csv"; a.click(); URL.revokeObjectURL(url);
  };
  return <ConsoleShell active="Reports & Analytics" crumb="REPORTS" title="Reports & Analytics" subtitle="Track data protection trends and generate compliance reports." actions={<>
    <div className="flex rounded-md border border-border bg-secondary p-0.5">{(Object.keys(ranges) as Range[]).map((r) => <button key={r} onClick={() => setRange(r)} className={`rounded px-3 py-1.5 text-[11px] font-semibold ${r === range ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>{r}</button>)}</div>
    <Button variant="subtle" onClick={exportCsv}><Download /> Export</Button>
  </>}>
    <div className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {[{ l: "Events detected", v: total, i: ShieldAlert, t: "text-primary", n: `Last ${range}` }, { l: "Threats blocked", v: blocked, i: ShieldCheck, t: "text-success", n: `${Math.round((blocked / total) * 100)}% block rate` }, { l: "Mean time to resolve", v: "3.4h", i: Timer, t: "text-high", n: "Down from 4.1h" }, { l: "Repeat offenders", v: 12, i: TrendingDown, t: "text-critical", n: "Users with 3+ events" }].map(({ l, v, i: Icon, t, n }) => <div key={l} className="rounded-lg border border-border bg-card p-4 sm:p-5"><div className="flex items-start justify-between"><span className="text-xs text-muted-foreground">{l}</span><Icon className={`size-4 ${t}`} /></div><div className="mt-4 text-3xl font-extrabold leading-none">{v}</div><div className="mt-2 text-[11px] text-muted-foreground">{n}</div></div>)}
    </div>
    <div className="mt-7 grid gap-3 xl:grid-cols-3">
      <section className="rounded-lg border border-border bg-card p-5 xl:col-span-2"><h2 className="text-sm font-bold">Incident trend</h2><p className="mt-1 text-[11px] text-muted-foreground">Detected vs blocked events per day</p><div className="mt-4 h-64"><ResponsiveContainer><AreaChart data={trend}><defs><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} width={28} /><Tooltip {...tip} /><Area type="monotone" dataKey="detected" stroke="var(--primary)" fill="url(#gd)" strokeWidth={2} /><Area type="monotone" dataKey="blocked" stroke="var(--success)" fill="transparent" strokeWidth={2} /></AreaChart></ResponsiveContainer></div></section>
      <section className="rounded-lg border border-border bg-card p-5"><h2 className="text-sm font-bold">Severity mix</h2><p className="mt-1 text-[11px] text-muted-foreground">All incidents this period</p><div className="mt-2 h-44"><ResponsiveContainer><PieChart><Pie data={severity} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={3} stroke="none">{severity.map((s) => <Cell key={s.name} fill={s.color} />)}</Pie><Tooltip {...tip} /></PieChart></ResponsiveContainer></div><div className="grid grid-cols-2 gap-2">{severity.map((s) => <div key={s.name} className="flex items-center gap-2 text-[11px]"><span className="size-2 rounded-full" style={{ background: s.color }} />{s.name}<span className="ml-auto font-mono text-muted-foreground">{s.value}</span></div>)}</div></section>
    </div>
    <section className="mt-3 rounded-lg border border-border bg-card p-5"><h2 className="text-sm font-bold">Events by channel</h2><div className="mt-4 h-56"><ResponsiveContainer><BarChart data={channels}><CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} width={32} /><Tooltip {...tip} cursor={{ fill: "var(--secondary)" }} /><Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></section>
    <section className="mt-3 overflow-hidden rounded-lg border border-border bg-card"><div className="border-b border-border px-5 py-4"><h2 className="text-sm font-bold">Scheduled reports</h2></div><div className="divide-y divide-border">{reports.map((r) => <div key={r.name} className="flex flex-wrap items-center gap-3 px-5 py-3.5"><FileText className="size-4 text-primary" /><div className="min-w-0 flex-1"><div className="text-xs font-semibold">{r.name}</div><div className="mt-0.5 text-[11px] text-muted-foreground">{r.schedule} · {r.owner}</div></div><span className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-[10px]">{r.type}</span><span className="text-[11px] text-muted-foreground">Last run {r.last}</span></div>)}</div></section>
  </ConsoleShell>;
}
