import { AlertTriangle, CheckCircle2, GitCompareArrows, ShieldQuestion } from "lucide-react";
import { ActionCard } from "./components/ActionCard";
import { CharacterCard } from "./components/CharacterCard";
import { FailureRandomizer } from "./components/FailureRandomizer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InfoTable } from "./components/InfoTable";
import { QuickGuide } from "./components/QuickGuide";
import { Section } from "./components/Section";
import { TechnicalDebtCounter } from "./components/TechnicalDebtCounter";
import { basicActions } from "./data/actions";
import { blockRules } from "./data/blocks";
import { characterCards } from "./data/cards";
import { failures } from "./data/failures";
import { coneItems, debtRows, pyramidItems } from "./data/quickGuide";

const steps = ["Receba 2 cartas", "Receba 2 Pontos de Qualidade", "Escolha uma ação por turno", "Outros jogadores podem bloquear ou desafiar", "Quem perder 2 influências sai", "Último jogador vence"];

function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <Section id="como-jogar" title="Como jogar" subtitle="Cada jogador representa uma equipe tentando manter a qualidade do software enquanto protege suas influências."><div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]"><div className="surface rounded-lg p-5 text-base leading-8 text-slate-300"><p>No início da partida, cada jogador recebe 2 cartas de influência escondidas e 2 Pontos de Qualidade.</p><p className="mt-4">No seu turno, escolha uma ação. Algumas ações são básicas e podem ser feitas por qualquer jogador. Outras pertencem a cartas específicas, mas o jogador pode blefar dizendo que possui aquela carta.</p><p className="mt-4">Quando um jogador perde suas duas influências, ele sai da partida. O último jogador com pelo menos uma influência vence.</p></div><div className="grid gap-3">{steps.map((step, index) => <div key={step} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-skyBug text-sm font-black text-slate-950">{index + 1}</span><p className="font-bold text-slate-100">{step}</p></div>)}</div></div></Section>
      <Section id="acoes" title="Ações básicas" subtitle="Ações que qualquer jogador pode escolher no próprio turno."><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{basicActions.map((action) => <ActionCard key={action.name} action={action} />)}</div></Section>
      <Section id="cartas" title="Cartas e personagens" subtitle="Cada carta representa um papel ligado a testes de software."><div className="grid gap-5">{characterCards.map((card) => <CharacterCard key={card.name} card={card} />)}</div></Section>
      <Section id="bloqueios" title="Bloqueios" subtitle="Use esta tabela para resolver rapidamente quem pode bloquear cada ação."><InfoTable headers={["Ação recebida", "Quem pode bloquear", "Frase lúdica"]} rows={blockRules.map((rule) => [rule.action, rule.blockedBy, rule.phrase])} /></Section>
      <Section id="blefe" title="Blefe e desafio" subtitle="Você pode anunciar uma ação especial mesmo sem ter a carta. Alguém pode acreditar ou desafiar."><div className="grid gap-5 lg:grid-cols-3"><div className="surface rounded-lg p-5 lg:col-span-1"><ShieldQuestion className="mb-4 text-skyBug" size={30} /><p className="text-sm leading-7 text-slate-300">No Bug Coup, você não precisa mostrar sua carta ao usar uma ação especial. Você pode dizer que possui uma carta mesmo sem tê-la. Isso é o blefe.</p><p className="mt-3 text-sm leading-7 text-slate-300">Qualquer jogador pode desafiar. Quando isso acontece, o jogador acusado precisa provar se estava falando a verdade.</p></div><Outcome title="Falou a verdade" tone="success" items={["Mostre a carta.", "Embaralhe-a no repositório.", "Compre uma nova carta.", "Quem desafiou perde 1 influência."]} /><Outcome title="Estava blefando" tone="danger" items={["Revele uma de suas cartas.", "Você perde essa influência.", "A ação não acontece."]} /></div></Section>
      <Section id="cone" title="Pirâmide de Testes vs Cone de Teste" subtitle="A mecânica mostra a diferença entre uma estratégia saudável de testes e uma estratégia perigosa."><div className="grid gap-5 lg:grid-cols-2"><TestStrategy title="Pirâmide saudável" items={pyramidItems} tone="success" /><TestStrategy title="Cone de Teste" items={coneItems} tone="danger" /></div><div className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.9fr]"><div><h3 className="mb-3 text-xl font-black text-slate-50">Mecânica da Dívida Técnica</h3><InfoTable headers={["Tipo de teste", "Carta ligada", "Efeito na Dívida Técnica"]} rows={debtRows} /><p className="mt-4 rounded-md border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300">A Dívida Técnica nunca fica abaixo de zero. Quando um jogador chega a 3 Dívidas Técnicas, ele entra no Cone de Teste.</p></div><div className="rounded-lg border border-alert/50 bg-alert/10 p-5"><AlertTriangle className="mb-3 text-alert" size={30} /><h3 className="text-xl font-black text-slate-50">Entrou no Cone</h3><p className="mt-3 text-sm leading-7 text-slate-200">No início do próximo turno, escolha uma das opções:</p><ol className="mt-4 grid gap-3 text-sm font-bold leading-6 text-slate-100"><li className="rounded-md bg-slate-950/35 p-3">1. Refatorar: pagar 2 PQ e remover 2 Dívidas Técnicas.</li><li className="rounded-md bg-slate-950/35 p-3">2. Arriscar produção: comprar ou sortear uma Falha em Produção.</li></ol></div></div></Section>
      <Section id="falhas" title="Falhas em Produção" subtitle="Eventos possíveis quando um jogador decide arriscar produção."><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{failures.map((failure) => <article key={failure.name} className="rounded-lg border border-failure/35 bg-failure/10 p-5"><h3 className="text-xl font-black text-slate-50">{failure.name}</h3><p className="mt-3 text-sm font-bold text-red-100">{failure.effect}</p><p className="mt-3 text-sm leading-6 text-slate-300">{failure.description}</p></article>)}</div></Section>
      <Section id="ferramentas" title="Ferramentas da partida" subtitle="Contadores locais, sem login e sem persistência obrigatória."><div className="grid gap-5 lg:grid-cols-2"><TechnicalDebtCounter /><FailureRandomizer /></div></Section>
      <Section id="guia-rapido" title="Guia rápido da partida" subtitle="Resumo para consultar durante os turnos."><QuickGuide /></Section>
    </main>
    <Footer />
  </>;
}

function Outcome({ title, items, tone }: { title: string; items: string[]; tone: "success" | "danger" }) {
  return <div className={`rounded-lg border p-5 ${tone === "success" ? "border-quality/50 bg-quality/10" : "border-failure/50 bg-failure/10"}`}><CheckCircle2 className={tone === "success" ? "mb-4 text-quality" : "mb-4 text-failure"} size={30} /><h3 className="text-xl font-black text-slate-50">{title}</h3><ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-200">{items.map((item) => <li key={item} className="rounded-md bg-slate-950/28 p-3">{item}</li>)}</ul></div>;
}
function TestStrategy({ title, items, tone }: { title: string; items: string[]; tone: "success" | "danger" }) {
  return <article className={`rounded-lg border p-5 ${tone === "success" ? "border-quality/50 bg-quality/10" : "border-failure/50 bg-failure/10"}`}><GitCompareArrows className={tone === "success" ? "mb-4 text-quality" : "mb-4 text-failure"} size={30} /><h3 className="text-2xl font-black text-slate-50">{title}</h3><ul className="mt-4 grid gap-3">{items.map((item) => <li key={item} className="rounded-md border border-white/10 bg-slate-950/28 p-3 text-sm font-bold text-slate-100">{item}</li>)}</ul></article>;
}
export default App;
