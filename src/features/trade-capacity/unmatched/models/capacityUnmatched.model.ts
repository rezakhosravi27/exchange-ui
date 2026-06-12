import type { CapacityUnmatchedAPIResponseType } from '../types/capacityUnmatchedAPIResponse.type';
import type { CapacityUnmatchedBreakdownItem } from '../types/capacityUnmatchedBreakdown.type';
import type { CapacityUnmatchedType } from '../types/capacityUnmatched.type';

const LABEL_KEYS = [
  'currency',
  'label',
  'name',
  'title',
  'bucket',
  'priority',
  'side',
  'type',
  'category',
];

const BUY_KEYS = [
  'buy_remaining_irt',
  'buy_remaining',
  'buyRemainingIrt',
  'buyRemaining',
  'buy',
];

const SELL_KEYS = [
  'sell_remaining_irt',
  'sell_remaining',
  'sellRemainingIrt',
  'sellRemaining',
  'sell',
];

const NET_KEYS = [
  'net_unmatched_irt',
  'net_unmatched',
  'netRemainingIrt',
  'netRemaining',
  'net',
  'value',
  'total',
];

const toNumber = (value: unknown): number => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  return 0;
};

const extractLabel = (
  source: Record<string, unknown>,
  fallback: string,
): string => {
  for (const key of LABEL_KEYS) {
    const raw = source[key];

    if (typeof raw === 'string' && raw.trim() !== '') {
      return raw;
    }
  }

  return fallback;
};

const extractNumericValue = (
  source: Record<string, unknown>,
  keys: string[],
): number | undefined => {
  for (const key of keys) {
    if (!(key in source)) {
      continue;
    }

    const raw = source[key];

    if (raw === undefined || raw === null || raw === '') {
      continue;
    }

    return toNumber(raw);
  }

  return undefined;
};

const firstNumericValue = (
  source: Record<string, unknown>,
  ignoredKeys: string[],
): number | undefined => {
  for (const [key, value] of Object.entries(source)) {
    if (ignoredKeys.includes(key)) {
      continue;
    }

    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : undefined;
    }

    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);

      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return undefined;
};

const normalizeBreakdownItem = (
  entry: Record<string, unknown>,
  index: number,
): CapacityUnmatchedBreakdownItem => {
  const label = extractLabel(entry, `Item ${index + 1}`);
  const buy = extractNumericValue(entry, BUY_KEYS) ?? 0;
  const sell = extractNumericValue(entry, SELL_KEYS) ?? 0;
  let net = extractNumericValue(entry, NET_KEYS);

  if (net === undefined && (buy !== 0 || sell !== 0)) {
    net = buy - sell;
  }

  if (net === undefined) {
    net = firstNumericValue(entry, [...LABEL_KEYS, ...BUY_KEYS, ...SELL_KEYS, ...NET_KEYS]) ?? 0;
  }

  return {
    label,
    buyRemainingIrt: buy,
    sellRemainingIrt: sell,
    netUnmatchedIrt: net,
    raw: entry,
  };
};

const mapBreakdownGroup = (
  group: Array<Record<string, unknown>> | undefined,
): CapacityUnmatchedBreakdownItem[] => {
  if (!Array.isArray(group) || group.length === 0) {
    return [];
  }

  return group
    .map((entry, index) => {
      if (!entry || typeof entry !== 'object') {
        return null;
      }

      return normalizeBreakdownItem(entry, index);
    })
    .filter((item): item is CapacityUnmatchedBreakdownItem => Boolean(item));
};

export const mapCapacityUnmatchedApiToModel = (
  apiResponse: CapacityUnmatchedAPIResponseType,
): CapacityUnmatchedType => ({
  date: apiResponse.data.date,
  totalBuyRemainingIrt: apiResponse.data.total_buy_remaining_irt ?? 0,
  totalSellRemainingIrt: apiResponse.data.total_sell_remaining_irt ?? 0,
  netUnmatchedIrt: apiResponse.data.net_unmatched_irt ?? 0,
  generatedAt: apiResponse.data.generated_at,
  breakdown: {
    byCurrency: mapBreakdownGroup(apiResponse.data.breakdown?.by_currency),
    urgent: mapBreakdownGroup(apiResponse.data.breakdown?.urgent),
  },
});
