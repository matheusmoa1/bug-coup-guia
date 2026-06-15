import type { ReactNode } from "react";
export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><div className="mb-7 max-w-3xl"><p className="mb-2 text-sm font-bold uppercase tracking-normal text-skyBug">Manual de consulta</p><h2 className="text-3xl font-black text-slate-50 sm:text-4xl">{title}</h2>{subtitle ? <p className="mt-3 text-base leading-7 text-slate-300">{subtitle}</p> : null}</div>{children}</div></section>;
}
