import type { BlockRule } from "../types";
export const blockRules: BlockRule[] = [
  { action: "Planejar Testes", blockedBy: "Cliente/Stakeholder", phrase: "Os requisitos ainda estão confusos." },
  { action: "Teste Unitário", blockedBy: "Auditor de Qualidade", phrase: "Precisa verificar regressão." },
  { action: "Teste de Integração", blockedBy: "Integrador", phrase: "Minha integração está protegida." },
  { action: "Teste de Sistema", blockedBy: "Cliente/Stakeholder", phrase: "Esse cenário não representa o usuário." },
  { action: "Ataque de Bug Crítico", blockedBy: "Ninguém", phrase: "Bug crítico chegou em produção." },
];
