import type { FailureCard } from "../types";
export const failures: FailureCard[] = [
  { name: "Regressão", effect: "Perca 2 Pontos de Qualidade.", description: "Uma funcionalidade antiga quebrou após uma mudança." },
  { name: "Falha Visível", effect: "Revele 1 influência.", description: "A falha chegou ao usuário e prejudicou a confiança no sistema." },
  { name: "Bug Intermitente", effect: "Perca 1 PQ ou fique um turno sem atacar.", description: "A falha aparece apenas em alguns cenários difíceis de reproduzir." },
  { name: "Requisito Mal Interpretado", effect: "Troque uma carta com o repositório sem olhar antes.", description: "O sistema foi testado, mas o entendimento do requisito estava errado." },
  { name: "Teste Manual Demorado", effect: "Sua próxima ação custa +1 PQ.", description: "Você gastou tempo demais validando manualmente no topo do processo." },
];
