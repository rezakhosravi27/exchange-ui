import type { CapacityUnmatchedType } from '../types/capacityUnmatched.type';
import type { CapacityUnmatchedSummaryType } from '../types/capacityUnmatchedSummary.type';

export const mockCapacityData: CapacityUnmatchedType = {
  date: '2024-10-04',
  totalBuyRemainingIrt: 145_000_000,
  totalSellRemainingIrt: 118_500_000,
  netUnmatchedIrt: 26_500_000,
  generatedAt: '2024-10-04T08:15:00Z',
  breakdown: {
    byCurrency: [
      {
        label: 'USD',
        buyRemainingIrt: 62_000_000,
        sellRemainingIrt: 54_500_000,
        netUnmatchedIrt: 7_500_000,
        raw: {},
      },
      {
        label: 'EUR',
        buyRemainingIrt: 38_000_000,
        sellRemainingIrt: 28_000_000,
        netUnmatchedIrt: 10_000_000,
        raw: {},
      },
      {
        label: 'AED',
        buyRemainingIrt: 17_500_000,
        sellRemainingIrt: 21_000_000,
        netUnmatchedIrt: -3_500_000,
        raw: {},
      },
      {
        label: 'TRY',
        buyRemainingIrt: 9_000_000,
        sellRemainingIrt: 6_500_000,
        netUnmatchedIrt: 2_500_000,
        raw: {},
      },
    ],
    urgent: [
      {
        label: 'Immediate',
        buyRemainingIrt: 42_500_000,
        sellRemainingIrt: 29_000_000,
        netUnmatchedIrt: 13_500_000,
        raw: {},
      },
      {
        label: 'Same Day',
        buyRemainingIrt: 56_000_000,
        sellRemainingIrt: 48_500_000,
        netUnmatchedIrt: 7_500_000,
        raw: {},
      },
      {
        label: 'Next Day',
        buyRemainingIrt: 28_500_000,
        sellRemainingIrt: 25_000_000,
        netUnmatchedIrt: 3_500_000,
        raw: {},
      },
      {
        label: '48 Hours',
        buyRemainingIrt: 18_000_000,
        sellRemainingIrt: 16_000_000,
        netUnmatchedIrt: 2_000_000,
        raw: {},
      },
    ],
  },
};

export const mockCapacitySummaryData: CapacityUnmatchedSummaryType = {
  from: '2024-09-28',
  to: '2024-10-04',
  days: 7,
  sumBuyRemainingIrt: 812_000_000,
  sumSellRemainingIrt: 736_500_000,
  sumNetUnmatchedIrt: 75_500_000,
};

export const isTradeCapacityMockEnabled =
  import.meta.env.VITE_USE_TRADE_CAPACITY_MOCKS === 'true';
