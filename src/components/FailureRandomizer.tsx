import { Dices, RotateCcw } from "lucide-react";
import { useState } from "react";
import { failures } from "../data/failures";
import type { FailureCard } from "../types";
export function FailureRandomizer() {
  const [failure, setFailure] = useState<FailureCard | null>(null);
  function drawFailure() { setFailure(failures[Math.floor(Math.random() * failures.length)]); }
  return <div id="sorteador" className="surface scroll-mt-24 rounded-lg p-5"><div className="mb-5"><h3 className="text-2xl font-black text-slate-50">Sorteador de Falha em Produção</h3><p className="mt-1 text-sm text-slate-300">Use quando alguém arriscar produção ao entrar no Cone de Teste.</p></div><button type="button" onClick={drawFailure} className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-failure px-5 py-3 text-sm font-black text-white sm:w-auto">{failure ? <RotateCcw size={20} /> : <Dices size={20} />}{failure ? "Sortear novamente" : "Sortear Falha"}</button><div className="mt-5 min-h-44 rounded-lg border border-white/10 bg-slate-950/35 p-5">{failure ? <><p className="badge mb-3 bg-failure/15 text-red-100">Falha sorteada</p><h4 className="text-2xl font-black text-slate-50">{failure.name}</h4><p className="mt-3 text-base font-bold text-red-100">{failure.effect}</p><p className="mt-3 text-sm leading-6 text-slate-300">{failure.description}</p></> : <div className="flex h-32 items-center justify-center text-center text-sm leading-6 text-slate-400">Nenhuma falha sorteada ainda.</div>}</div></div>;
}
