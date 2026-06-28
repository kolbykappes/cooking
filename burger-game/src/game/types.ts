export type PattyState = 'empty' | 'raw' | 'cooking' | 'ready' | 'burnt';

export interface GrillSlot {
  id: number;
  state: PattyState;
  cookTime: number; // seconds accumulated
}

export interface Customer {
  id: number;
  order: OrderType;
  patience: number; // 0-1, decays over time
  maxPatience: number; // seconds until patience hits 0
  timeWaiting: number; // seconds accumulated
  served: boolean;
  left: boolean;
}

export type OrderType = 'plain_burger';

export interface KitchenState {
  grillSlots: GrillSlot[];
  cookedPatties: number;
}

export interface QueueState {
  customers: Customer[];
  nextCustomerId: number;
  servedCount: number;
  lostCount: number;
}

export interface SessionState {
  phase: 'idle' | 'countdown' | 'playing' | 'won' | 'lost';
  timeRemaining: number;
  score: number;
  targetOrders: number;
  countdownTimer: number;
}

export interface GameState {
  session: SessionState;
  kitchen: KitchenState;
  queue: QueueState;
}
