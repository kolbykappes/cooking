import { create } from 'zustand';
import type { GameState, Customer } from '../game/types';
import { getRandomOrder } from '../game/recipes';
import {
  GRILL_SLOTS,
  LEVEL_TIME,
  TARGET_ORDERS,
  COUNTDOWN_DURATION,
  COOK_TIME_READY,
  COOK_TIME_BURNT,
  MAX_QUEUE,
  CUSTOMER_SPAWN_INTERVAL,
  CUSTOMER_PATIENCE,
  LOST_CUSTOMER_PENALTY,
  POINTS_PER_SERVE,
  SPEED_BONUS_THRESHOLD,
  SPEED_BONUS_POINTS,
} from '../game/config';

function createInitialState(): GameState {
  return {
    session: {
      phase: 'idle',
      timeRemaining: LEVEL_TIME,
      score: 0,
      targetOrders: TARGET_ORDERS,
      countdownTimer: COUNTDOWN_DURATION,
    },
    kitchen: {
      grillSlots: Array.from({ length: GRILL_SLOTS }, (_, i) => ({
        id: i,
        state: 'empty' as const,
        cookTime: 0,
      })),
      cookedPatties: 0,
    },
    queue: {
      customers: [],
      nextCustomerId: 1,
      servedCount: 0,
      lostCount: 0,
    },
  };
}

let spawnAccumulator = 0;
let rafId: number | null = null;
let lastTimestamp: number | null = null;

interface GameStore extends GameState {
  startGame: () => void;
  resetGame: () => void;
  tapGrillSlot: (slotId: number) => void;
  tapServe: () => void;
}

function gameLoop(timestamp: number, set: (fn: (prev: GameStore) => Partial<GameStore>) => void) {
  if (lastTimestamp === null) {
    lastTimestamp = timestamp;
    rafId = requestAnimationFrame((ts) => gameLoop(ts, set));
    return;
  }

  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
  lastTimestamp = timestamp;

  set((prev) => {
    if (prev.session.phase === 'countdown') {
      const newCountdown = prev.session.countdownTimer - dt;
      if (newCountdown <= 0) {
        return { session: { ...prev.session, countdownTimer: 0, phase: 'playing' } } as Partial<GameStore>;
      }
      return { session: { ...prev.session, countdownTimer: newCountdown } } as Partial<GameStore>;
    }

    if (prev.session.phase !== 'playing') {
      rafId = null;
      return {} as Partial<GameStore>;
    }

    const newTime = prev.session.timeRemaining - dt;
    if (newTime <= 0) {
      rafId = null;
      return {
        session: { ...prev.session, timeRemaining: 0, phase: 'lost' },
      } as Partial<GameStore>;
    }

    const newSlots = prev.kitchen.grillSlots.map(slot => {
      if (slot.state === 'empty' || slot.state === 'burnt') return slot;
      const newCookTime = slot.cookTime + dt;
      let newState = slot.state;
      if (newCookTime >= COOK_TIME_BURNT) newState = 'burnt';
      else if (newCookTime >= COOK_TIME_READY) newState = 'ready';
      else newState = 'cooking';
      return { ...slot, cookTime: newCookTime, state: newState as typeof slot.state };
    });

    let score = prev.session.score;
    let lostCount = prev.queue.lostCount;
    const updatedCustomers = prev.queue.customers
      .map(c => {
        if (c.served || c.left) return c;
        const newWait = c.timeWaiting + dt;
        const newPatience = Math.max(0, 1 - newWait / c.maxPatience);
        if (newPatience <= 0) {
          score += LOST_CUSTOMER_PENALTY;
          lostCount++;
          return { ...c, timeWaiting: newWait, patience: 0, left: true };
        }
        return { ...c, timeWaiting: newWait, patience: newPatience };
      })
      .filter(c => !c.left);

    spawnAccumulator += dt;
    let newCustomers = updatedCustomers;
    let nextId = prev.queue.nextCustomerId;
    const activeCount = newCustomers.filter(c => !c.served && !c.left).length;
    if (spawnAccumulator >= CUSTOMER_SPAWN_INTERVAL && activeCount < MAX_QUEUE) {
      spawnAccumulator = 0;
      const customer: Customer = {
        id: nextId++,
        order: getRandomOrder(),
        patience: 1,
        maxPatience: CUSTOMER_PATIENCE,
        timeWaiting: 0,
        served: false,
        left: false,
      };
      newCustomers = [...newCustomers, customer];
    }

    let phase = prev.session.phase;
    if (prev.queue.servedCount >= prev.session.targetOrders) {
      phase = 'won';
      rafId = null;
    }

    return {
      session: { ...prev.session, timeRemaining: newTime, score, phase },
      kitchen: { ...prev.kitchen, grillSlots: newSlots },
      queue: { ...prev.queue, customers: newCustomers, lostCount, nextCustomerId: nextId },
    } as Partial<GameStore>;
  });

  if (rafId !== null) {
    rafId = requestAnimationFrame((ts) => gameLoop(ts, set));
  }
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...createInitialState(),

  startGame: () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    spawnAccumulator = 0;
    lastTimestamp = null;

    const initial = createInitialState();
    initial.session.phase = 'countdown';
    set({ ...initial });

    rafId = requestAnimationFrame((ts) => gameLoop(ts, set));
  },

  resetGame: () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    spawnAccumulator = 0;
    lastTimestamp = null;
    set({ ...createInitialState() });
  },

  tapGrillSlot: (slotId: number) => {
    set((prev) => {
      if (prev.session.phase !== 'playing') return {} as Partial<GameStore>;
      const slot = prev.kitchen.grillSlots.find(s => s.id === slotId);
      if (!slot) return {} as Partial<GameStore>;

      if (slot.state === 'empty') {
        const newSlots = prev.kitchen.grillSlots.map(s =>
          s.id === slotId ? { ...s, state: 'raw' as const, cookTime: 0 } : s
        );
        return { kitchen: { ...prev.kitchen, grillSlots: newSlots } } as Partial<GameStore>;
      }

      if (slot.state === 'ready') {
        const newSlots = prev.kitchen.grillSlots.map(s =>
          s.id === slotId ? { ...s, state: 'empty' as const, cookTime: 0 } : s
        );
        return { kitchen: { ...prev.kitchen, grillSlots: newSlots, cookedPatties: prev.kitchen.cookedPatties + 1 } } as Partial<GameStore>;
      }

      if (slot.state === 'burnt') {
        const newSlots = prev.kitchen.grillSlots.map(s =>
          s.id === slotId ? { ...s, state: 'empty' as const, cookTime: 0 } : s
        );
        return { kitchen: { ...prev.kitchen, grillSlots: newSlots } } as Partial<GameStore>;
      }

      return {} as Partial<GameStore>;
    });
  },

  tapServe: () => {
    set((prev) => {
      if (prev.session.phase !== 'playing') return {} as Partial<GameStore>;
      if (prev.kitchen.cookedPatties <= 0) return {} as Partial<GameStore>;
      const customer = prev.queue.customers.find(c => !c.served && !c.left);
      if (!customer) return {} as Partial<GameStore>;

      let points = POINTS_PER_SERVE;
      if (customer.patience > SPEED_BONUS_THRESHOLD) points += SPEED_BONUS_POINTS;

      const newCustomers = prev.queue.customers.filter(c => c.id !== customer.id);
      const newServed = prev.queue.servedCount + 1;

      let phase = prev.session.phase;
      if (newServed >= prev.session.targetOrders) {
        phase = 'won';
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      return {
        session: { ...prev.session, score: prev.session.score + points, phase },
        kitchen: { ...prev.kitchen, cookedPatties: prev.kitchen.cookedPatties - 1 },
        queue: { ...prev.queue, customers: newCustomers, servedCount: newServed },
      } as Partial<GameStore>;
    });
  },
}));
