import type { CapacityUnmatchedBreakdown } from './capacityUnmatchedBreakdown.type';

export type CapacityUnmatchedType = {
  date: string;
  totalBuyRemainingIrt: number;
  totalSellRemainingIrt: number;
  netUnmatchedIrt: number;
  generatedAt: string;
  breakdown: CapacityUnmatchedBreakdown;
};
