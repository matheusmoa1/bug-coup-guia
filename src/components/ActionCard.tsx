import { Bug, CircleDollarSign, ShieldAlert } from "lucide-react";
import type { BasicAction } from "../types";
import { cn } from "../lib/utils";
export function ActionCard({ action }: { action: BasicAction }) {
  const highlightClass = { danger: "border-failure/60 bg-failure/10", warning: "border-alert/60 bg-alert/10", success: "border-quality/60 bg-quality/10" } as const;
  return <article className={cn("surface rounded-lg p-5", action.highlight && highlightClass[action.highlight])}><div className="mb-4 flex items-start justify-between gap-3"><h3 className="text-xl font-black text-slate-50">{action.name}</h3><span className="badge bg-white/5"><CircleDollarSign size={14} />{action.cost}</span></div><p className="mb-3 text-sm font-bold text-sky-100">{action.effect}</p><p className="text-sm leading-6 text-slate-300">{action.explanation}</p><div className="mt-4 flex items-start gap-2 rounded-md bg-slate-950/35 p-3 text-sm text-slate-200">{action.highlight === "danger" ? <Bug className="mt-0.5 shrink-0 text-failure" size={17} /> : <ShieldAlert className="mt-0.5 shrink-0 text-alert" size={17} />}<span>{action.block}</span></div></article>;
}
