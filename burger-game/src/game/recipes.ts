import type { OrderType } from './types';

export interface Recipe {
  type: OrderType;
  label: string;
  emoji: string;
  pattiesRequired: number;
}

export const RECIPES: Record<OrderType, Recipe> = {
  plain_burger: {
    type: 'plain_burger',
    label: 'Burger',
    emoji: '🍔',
    pattiesRequired: 1,
  },
};

export function getRandomOrder(): OrderType {
  return 'plain_burger';
}
