import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FileLock2, Plus, Search, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsoleShell } from "@/components/console-shell";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Policies | AepttasShield Enterprise DLP" },
    { name: "description", content: "Create, enable and manage data loss prevention policies across every channel." },
    { property: "og:title", content: "Policies | AepttasShield" },
    { property: "og:description", content: "Manage DLP policies for email, endpoints, USB, cloud and GenAI channels." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PoliciesPage,
});

type Action = "Block" | "Quarantine" | "Alert" | "Encrypt";
type Policy = { id: string; name: string; channel: string; data: string; action: Action; enabled: boolean; hits: number; updated: string };
const seed: Policy[] = [
  { id: "POL-101", name: "Confidential data · USB block", channel: "USB / Removable", data: "Confidential", action: "Block", enabled: true, hits: 128, updated: "Sep 20, 2026" },
  { id: "POL-102", name: "PII · External email", channel: "Email DLP", data: "PII", action: "Quarantine", enabled: true, hits: 342, updated: "Sep 18, 2026" },
  { id: "POL-103", name: "Source code · AI protection", channel: "GenAI / LLM", data: "Source code", action: "Block", enabled: true, hits: 196, updated: "Sep 25, 2026" },
  { id: "POL-104", name: "Restricted data · Cloud upload", channel: "Cloud / CASB", data: "Restricted", action: "Block", enabled: true, hits: 154, updated: "Sep 10, 2026" },
  { id: "POL-105", name: "Financial data · Device trust", channel: "Endpoint", data: "Financial", action: "Alert", enabled: false, hits: 61, updated: "Aug 30, 2026" },
  { id: "POL-106", name: "Employee PII · Bulk export", channel: "Web", data: "PII", action: "Alert", enabled: true, hits: 43, updated: "Aug 22, 2026" },
  { id: "POL-107", name: "Mobile · Clipboard control", channel: "Mobile / Android", data: "Confidential", action: "Encrypt", enabled: false, hits: 9, updated: "Aug 15, 2026" },
];
const actionClass: Record<Action, string> = { Block: "text-critical bg-critical/10 border-critical/25", Quarantine: "text-high bg-high/10 border-high/25", Alert: "text-medium bg-medium/10 border-medium/25", Encrypt: "text-low bg-low/10 border-low/25" };
const channelOptions = ["USB / Removable", "Email DLP", "GenAI / LLM", "Cloud / CASB", "Endpoint", "Web", "Mobile / Android"];
const field = "h-9 w-full rounded-md border border-input bg-secondary px-3 text-xs outline-none focus:border-ring";

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return <button role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${on ? "brand-gradient" : "bg-input"}`}><span className={`absolute top-0.5 size-4 rounded-full bg-foreground transition-all ${on ? "left-4.5" : "left-0.5"}`} /></button>;
}

function PoliciesPage() {
  const [policies, setPolicies] = useState(seed);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ name: "", channel: "USB / Removable", data: "Confidential", action: "Block" as Action });
  const list = useMemo(() => policies.filter((p) => (!q || `${p.name} ${p.id} ${p.channel}`.toLowerCase().includes(q.toLowerCase())) && (status === "All" || (status === "Enabled") === p.enabled)), [policies, q, status]);
  const active = policies.filter((p) => p.enabled).length;
  const save = () => {
    if (!draft.name.trim()) return;
    setPolicies((p) => [{ id: `POL-${100 + p.length + 1}`, ...draft, name: draft.name.trim(), enabled: true, hits: 0, updated: "Just now" }, ...p]);
    setCreating(false); setDraft({ ...draft, name: "" });
  };
  return <ConsoleShell active="Policies" crumb="POLICIES" title="Policy Management" subtitle="Define how sensitive data is detected and protected across channels." actions={<Button variant="console" onClick={() => setCreating(true)}><Plus /> New policy</Button>}>
    <div className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {[{ l: "Total policies", v: policies.length, t: "text-primary" }, { l: "Enabled", v: active, t: "text-success" }, { l: "Disabled", v: policies.length - active, t: "text-muted-foreground" }, { l: "Matches (30d)", v: policies.reduce((s, p) => s + p.hits, 0), t: "text-high" }].map(({ l, v, t }) => <div key={l} className="rounded-lg border border-border bg-card p-4 sm:p-5"><div className="flex items-start justify-between"><span className="text-xs text-muted-foreground">{l}</span><ShieldCheck className={`size-4 ${t}`} /></div><div className="mt-4 text-3xl font-extrabold leading-none">{v.toString().padStart(2, "0")}</div></div>)}
    </div>
    <section className="mt-7 overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3 sm:px-5"><div className="relative w-full sm:w-72"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input aria-label="Search policies" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search policies..." className={`${field} pl-9`} /></div><div className="flex rounded-md border border-border bg-secondary p-0.5">{["All", "Enabled", "Disabled"].map((s) => <button key={s} onClick={() => setStatus(s)} className={`rounded px-3 py-1.5 text-[11px] font-semibold ${s === status ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>{s}</button>)}</div><span className="ml-auto text-[11px] text-muted-foreground">{list.length} policies</span></div>
      <div className="divide-y divide-border">{list.map((p) => <div key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5"><FileLock2 className={`size-4 shrink-0 ${p.enabled ? "text-primary" : "text-muted-foreground"}`} /><div className="min-w-0 flex-1 basis-56"><div className="text-xs font-semibold">{p.name}</div><div className="mt-1 font-mono text-[10px] text-muted-foreground">{p.id} · {p.channel} · {p.data}</div></div><span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${actionClass[p.action]}`}>{p.action}</span><span className="w-24 text-[11px] text-muted-foreground">{p.hits} matches</span><span className="hidden w-24 text-[11px] text-muted-foreground md:block">{p.updated}</span><Toggle on={p.enabled} label={`Toggle ${p.name}`} onChange={() => setPolicies((all) => all.map((x) => x.id === p.id ? { ...x, enabled: !x.enabled } : x))} /></div>)}{list.length === 0 && <div className="p-10 text-center text-xs text-muted-foreground">No policies match your search.</div>}</div>
    </section>
    {creating && <div className="fixed inset-0 z-50 flex justify-end bg-background/75" onMouseDown={() => setCreating(false)}><section role="dialog" aria-modal="true" aria-label="New policy" onMouseDown={(e) => e.stopPropagation()} className="flex h-full w-full max-w-110 flex-col border-l border-border bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-border p-5"><h2 className="text-lg font-bold">New policy</h2><Button variant="ghost" size="icon" aria-label="Close" onClick={() => setCreating(false)}><X /></Button></div>
      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        <label className="block text-xs font-bold">Policy name<input autoFocus value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Health records · Email block" className={`${field} mt-2 font-normal`} /></label>
        <label className="block text-xs font-bold">Channel<select value={draft.channel} onChange={(e) => setDraft({ ...draft, channel: e.target.value })} className={`${field} mt-2 font-normal`}>{channelOptions.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="block text-xs font-bold">Data type<select value={draft.data} onChange={(e) => setDraft({ ...draft, data: e.target.value })} className={`${field} mt-2 font-normal`}>{["Confidential", "PII", "Financial", "Source code", "Restricted", "Health records"].map((c) => <option key={c}>{c}</option>)}</select></label>
        <div><div className="mb-2 text-xs font-bold">Action</div><div className="grid grid-cols-2 gap-2">{(["Block", "Quarantine", "Alert", "Encrypt"] as Action[]).map((a) => <button key={a} onClick={() => setDraft({ ...draft, action: a })} className={`rounded-md border px-3 py-2 text-xs font-semibold ${draft.action === a ? "border-primary bg-accent" : "border-border bg-secondary text-muted-foreground"}`}>{a}</button>)}</div></div>
      </div>
      <div className="flex justify-end gap-2 border-t border-border p-5"><Button variant="subtle" onClick={() => setCreating(false)}>Cancel</Button><Button variant="console" disabled={!draft.name.trim()} onClick={save}>Create policy</Button></div>
    </section></div>}
  </ConsoleShell>;
}
