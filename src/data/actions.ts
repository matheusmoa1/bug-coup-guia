import type { BasicAction } from "../types";
export const basicActions: BasicAction[] = [
  { name: "Coletar Requisito", type: "basic", cost: "0 PQ", effect: "Ganhe 1 Ponto de Qualidade.", explanation: "Você conversa com usuários, cliente ou equipe para entender melhor o que o sistema precisa fazer.", block: "Não pode ser bloqueada.", highlight: "success" },
  { name: "Planejar Testes", type: "basic", cost: "0 PQ", effect: "Ganhe 2 Pontos de Qualidade.", explanation: "Você prepara casos de teste, cenários e estratégia antes de testar.", block: "Pode ser bloqueada pelo Cliente/Stakeholder. “Os requisitos ainda estão confusos.”", highlight: "warning" },
  { name: "Corrigir Bug Simples", type: "basic", cost: "0 PQ", effect: "Remova 1 Dívida Técnica sua.", explanation: "Você corrige um defeito pequeno antes que ele gere uma falha maior.", block: "Não pode ser bloqueada.", highlight: "success" },
  { name: "Refatorar Base de Testes", type: "basic", cost: "2 PQ", effect: "Remova 2 Dívidas Técnicas suas.", explanation: "Você melhora sua base de testes e reduz riscos futuros.", block: "Não pode ser bloqueada." },
  { name: "Ataque de Bug Crítico", type: "basic", cost: "7 PQ", effect: "Escolha um jogador. Ele perde 1 influência.", explanation: "Uma falha grave foi encontrada no projeto adversário.", block: "Não pode ser bloqueada.", highlight: "danger" },
];
