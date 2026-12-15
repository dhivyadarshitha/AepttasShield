import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Bell, BrainCircuit, Cloud, FileBarChart2, FileLock2, LayoutDashboard, Mail, Menu, Monitor, Settings, Shield, ShieldAlert, Smartphone, Usb, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type NavItem = { label: string; icon: typeof Shield; to?: "/" };
export const consoleNavigation: { section: string; items: NavItem[] }[] = [
  { section: "SECURITY", items: [{ label: "Dashboard", icon: LayoutDashboard }] },
  { section: "PROTECTION", items: [{ label: "Endpoints", icon: Monitor }, { label: "GenAI / LLM Guard", icon: BrainCircuit }, { label: "Email DLP", icon: Mail }, { label: "USB & Removable Media", icon: Usb }, { label: "Cloud / CASB", icon: Cloud }, { label: "Mobile / Android", icon: Smartphone }] },
  { section: "OPERATIONS", items: [{ label: "Incidents", icon: ShieldAlert, }, { label: "Reports & Analytics", icon: FileBarChart2, }, { label: "Policies", icon: FileLock2, to: "/" }] },
];

export function ConsoleShell({ active, crumb, title, subtitle, actions, children }: { active: string; crumb: string; title: string; subtitle: string; actions?: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen overflow-x-clip bg-background text-foreground lg:flex">
    {open && <div className="fixed inset-0 z-30 bg-background/80 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-border bg-sidebar transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-17 items-center gap-3 border-b border-border px-5">
        <div className="brand-gradient flex size-9 shrink-0 items-center justify-center rounded-lg shadow-lg shadow-primary/20"><Shield className="size-5 text-primary-foreground" strokeWidth={2.3} /></div>
        <div className="min-w-0"><div className="text-sm font-extrabold">AepttasShield</div><div className="text-[10px] text-muted-foreground">Enterprise DLP</div></div>
        <Button size="icon" variant="ghost" className="ml-auto lg:hidden" aria-label="Close navigation" onClick={() => setOpen(false)}><X /></Button>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Main navigation">
        {consoleNavigation.map((g) => <div key={g.section}><div className="px-3 pb-2 text-[10px] font-bold tracking-[0.17em] text-muted-foreground">{g.section}</div><div className="space-y-1">{g.items.map(({ label, icon: Icon, to }) => {
          const cls = label === active ? "flex h-9 items-center gap-3 rounded-md border-l-2 border-primary bg-sidebar-accent px-3 text-xs font-bold text-sidebar-accent-foreground" : "flex h-9 items-center gap-3 rounded-md px-3 text-xs text-sidebar-foreground hover:bg-secondary";
          return to ? <Link key={label} to={to} className={cls}><Icon className="size-4 shrink-0" />{label}</Link> : <div key={label} className={cls}><Icon className="size-4 shrink-0" />{label}</div>;
        })}</div></div>)}
      </nav>
      <div className="border-t border-border p-4"><div className="flex items-center gap-3 rounded-md bg-secondary p-2.5"><div className="brand-gradient grid size-8 place-items-center rounded-full text-[10px] font-bold text-primary-foreground">AD</div><div><div className="text-xs font-bold">Administrator</div><div className="text-[10px] text-muted-foreground">Security Admin</div></div><Settings className="ml-auto size-4 text-muted-foreground" /></div></div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="flex h-17 items-center gap-3 border-b border-border bg-sidebar/70 px-4 sm:px-7">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu /></Button>
        <div className="ml-auto flex items-center gap-2"><span className="hidden items-center gap-2 text-[11px] text-muted-foreground md:flex"><span className="size-1.5 rounded-full bg-success" /> System operational</span><Button variant="subtle" size="icon" aria-label="Notifications"><Bell /></Button><div className="ml-1 flex size-8 items-center justify-center rounded-full brand-gradient text-[10px] font-bold text-primary-foreground">AD</div><div className="hidden text-[11px] leading-tight sm:block"><strong className="block">Administrator</strong><span className="text-muted-foreground">Security Admin</span></div></div>
      </header>
      <main className="mx-auto max-w-400 px-4 pb-14 pt-7 sm:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 text-[10px] font-bold tracking-[0.2em] text-muted-foreground">SECURITY OPERATIONS <span className="mx-2 text-primary">/</span> {crumb}</div><h1 className="text-2xl font-extrabold sm:text-[28px]">{title}</h1><p className="mt-1 text-xs text-muted-foreground sm:text-sm">{subtitle}</p></div>{actions && <div className="flex flex-wrap gap-2">{actions}</div>}</div>
        {children}
        <p className="mt-6 text-[11px] text-muted-foreground">Demonstration interface · Sample data only. No live backend is connected.</p>
      </main>
    </div>
  </div>;
}
