export const TICK_RATE = 10; // ticks per second
export const TICK_INTERVAL = 1000 / TICK_RATE;

export const LEVEL_TIME = 60; // seconds
export const TARGET_ORDERS = 5;
export const COUNTDOWN_DURATION = 3; // seconds

export const GRILL_SLOTS = 3;
export const MAX_QUEUE = 4;

// Grill timing (seconds)
export const COOK_TIME_READY = 5; // seconds to reach "ready"
export const COOK_TIME_BURNT = 9; // seconds to reach "burnt"

// Customer timing
export const CUSTOMER_PATIENCE = 15; // seconds before leaving
export const CUSTOMER_SPAWN_INTERVAL = 4; // seconds between new customers

// Scoring
export const POINTS_PER_SERVE = 100;
export const SPEED_BONUS_THRESHOLD = 0.6; // patience above this = speed bonus
export const SPEED_BONUS_POINTS = 50;
export const LOST_CUSTOMER_PENALTY = -25;
