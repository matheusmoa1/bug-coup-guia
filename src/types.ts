export type BasicAction = { name: string; type: "basic"; cost: string; effect: string; explanation: string; block: string; highlight?: "danger" | "warning" | "success"; };
export type CharacterCard = { name: string; role: string; specialAction: string; cost: string; effect: string; explanation: string; blockedBy: string; blockPhrase: string; technicalDebtEffect: string; concept: string; color: "blue" | "green" | "yellow" | "red" | "purple"; icon: string; imageSrc?: string; };
export type BlockRule = { action: string; blockedBy: string; phrase: string; };
export type FailureCard = { name: string; effect: string; description: string; };
