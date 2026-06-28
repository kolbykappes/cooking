import type { GameState, GrillSlot, Customer } from './types';
import {
  COOK_TIME_READY,
  COOK_TIME_BURNT,
  MAX_QUEUE,
  CUSTOMER_SPAWN_INTERVAL,
  CUSTOMER_PATIENCE,
  LOST_CUSTOMER_PENALTY,
} from './config';
import { getRandomOrder } from './recipes';

export function tick(state: GameState, dt: number): GameState {
  if (state.session.phase === 'idle') return state;
  if (state.session.phase === 'countdown') {
    return tickCountdown(state, dt);
  }
  if (state.session.phase !== 'playing') return state;

  let next = structuredClone(state);

  next = tickTimer(next, dt);
  if (next.session.phase !== 'playing') return next;

  next = tickGrill(next, dt);
  next = tickCustomers(next, dt);
  next = tickSpawner(next, dt);
  next = checkWin(next);

  return next;
}

function tickCountdown(state: GameState, dt: number): GameState {
  const next = structuredClone(state);
  next.session.countdownTimer -= dt;
  if (next.session.countdownTimer <= 0) {
    next.session.phase = 'playing';
  }
  return next;
}

function tickTimer(state: GameState, dt: number): GameState {
  state.session.timeRemaining -= dt;
  if (state.session.timeRemaining <= 0) {
    state.session.timeRemaining = 0;
    state.session.phase = 'lost';
  }
  return state;
}

function tickGrill(state: GameState, dt: number): GameState {
  for (const slot of state.kitchen.grillSlots) {
    if (slot.state === 'raw' || slot.state === 'cooking' || slot.state === 'ready') {
      slot.cookTime += dt;
      updatePattyState(slot);
    }
  }
  return state;
}

function updatePattyState(slot: GrillSlot): void {
  if (slot.cookTime >= COOK_TIME_BURNT) {
    slot.state = 'burnt';
  } else if (slot.cookTime >= COOK_TIME_READY) {
    slot.state = 'ready';
  } else if (slot.cookTime > 0) {
    slot.state = 'cooking';
  }
}

function tickCustomers(state: GameState, dt: number): GameState {
  for (const customer of state.queue.customers) {
    if (customer.served || customer.left) continue;
    customer.timeWaiting += dt;
    customer.patience = Math.max(0, 1 - customer.timeWaiting / customer.maxPatience);
    if (customer.patience <= 0) {
      customer.left = true;
      state.queue.lostCount++;
      state.session.score += LOST_CUSTOMER_PENALTY;
    }
  }
  // Remove departed customers
  state.queue.customers = state.queue.customers.filter(c => !c.left);
  return state;
}

let spawnAccumulator = 0;

export function resetSpawnAccumulator(): void {
  spawnAccumulator = 0;
}

function tickSpawner(state: GameState, dt: number): GameState {
  spawnAccumulator += dt;
  const activeCustomers = state.queue.customers.filter(c => !c.served && !c.left).length;

  if (spawnAccumulator >= CUSTOMER_SPAWN_INTERVAL && activeCustomers < MAX_QUEUE) {
    spawnAccumulator = 0;
    const customer: Customer = {
      id: state.queue.nextCustomerId++,
      order: getRandomOrder(),
      patience: 1,
      maxPatience: CUSTOMER_PATIENCE,
      timeWaiting: 0,
      served: false,
      left: false,
    };
    state.queue.customers.push(customer);
  }
  return state;
}

function checkWin(state: GameState): GameState {
  if (state.queue.servedCount >= state.session.targetOrders) {
    state.session.phase = 'won';
  }
  return state;
}

// --- Player actions (called from UI, not from tick) ---

export function placePatty(state: GameState, slotId: number): GameState {
  const next = structuredClone(state);
  const slot = next.kitchen.grillSlots.find(s => s.id === slotId);
  if (!slot || slot.state !== 'empty') return state;
  slot.state = 'raw';
  slot.cookTime = 0;
  return next;
}

export function pullPatty(state: GameState, slotId: number): GameState {
  const next = structuredClone(state);
  const slot = next.kitchen.grillSlots.find(s => s.id === slotId);
  if (!slot) return state;

  if (slot.state === 'ready') {
    next.kitchen.cookedPatties++;
    slot.state = 'empty';
    slot.cookTime = 0;
    return next;
  }
  if (slot.state === 'burnt') {
    slot.state = 'empty';
    slot.cookTime = 0;
    return next;
  }
  return state;
}

export function serveCustomer(state: GameState): GameState {
  if (state.kitchen.cookedPatties <= 0) return state;
  const next = structuredClone(state);
  const customer = next.queue.customers.find(c => !c.served && !c.left);
  if (!customer) return state;

  next.kitchen.cookedPatties--;
  customer.served = true;
  next.queue.servedCount++;

  let points = 100;
  if (customer.patience > 0.6) points += 50; // speed bonus

  next.session.score += points;

  // Remove served customer
  next.queue.customers = next.queue.customers.filter(c => !c.served);

  return next;
}
