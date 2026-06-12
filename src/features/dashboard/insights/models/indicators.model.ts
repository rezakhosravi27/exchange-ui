import type {
  DashboardIndicator,
  IndicatorRawItem,
  IndicatorsResponse,
  InsightsIndicatorsModel,
} from '../types/indicators.type';

const TITLE_KEYS = ['title', 'name', 'label', 'metric', 'indicator'];
const VALUE_KEYS = ['value', 'amount', 'total', 'count', 'price', 'current'];
const CHANGE_KEYS = [
  'change',
  'change_percent',
  'changePercentage',
  'percentage',
  'growth',
  'delta',
];
const DESCRIPTION_KEYS = ['description', 'summary', 'subtitle', 'note'];

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
});

const toTitleCase = (value: string) =>
  value
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|\s)\S/g, (match) => match.toUpperCase());

const formatValue = (value: unknown): string => {
  if (value === null || value === undefined) {
    return '-';
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return numberFormatter.format(value);
  }

  if (typeof value === 'string') {
    return value.trim() || '-';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const findFirstKey = (item: IndicatorRawItem, keys: Array<string>) => {
  for (const key of keys) {
    if (key in item && item[key] !== undefined) {
      return key;
    }
  }

  return undefined;
};

const extractTitle = (item: IndicatorRawItem, fallback: string) => {
  const key = findFirstKey(item, TITLE_KEYS);

  if (key) {
    const value = item[key];
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }

  return fallback;
};

const extractValue = (item: IndicatorRawItem) => {
  const key = findFirstKey(item, VALUE_KEYS);

  if (key) {
    return formatValue(item[key]);
  }

  const numericEntry = Object.entries(item).find(
    ([, value]) => typeof value === 'number' && Number.isFinite(value),
  );

  if (numericEntry) {
    return formatValue(numericEntry[1]);
  }

  const stringEntry = Object.entries(item).find(
    ([, value]) => typeof value === 'string' && value.trim().length > 0,
  );

  if (stringEntry) {
    return formatValue(stringEntry[1]);
  }

  return '-';
};

const parseChange = (
  value: unknown,
): { label: string; trend?: 'up' | 'down' } => {
  if (value === null || value === undefined) {
    return { label: '' };
  }

  const formatted = formatValue(value);
  const numericValue = Number.parseFloat(formatted.replace(/%/g, ''));

  if (!Number.isNaN(numericValue)) {
    if (numericValue > 0) {
      return {
        label: `${numericValue > 0 ? '+' : ''}${formatted}`,
        trend: 'up',
      };
    }

    if (numericValue < 0) {
      return { label: formatted, trend: 'down' };
    }
  }

  if (formatted.startsWith('+')) {
    return { label: formatted, trend: 'up' };
  }

  if (formatted.startsWith('-')) {
    return { label: formatted, trend: 'down' };
  }

  return { label: formatted };
};

const extractChange = (item: IndicatorRawItem) => {
  const key = findFirstKey(item, CHANGE_KEYS);

  if (!key) {
    return { label: '', trend: undefined };
  }

  return parseChange(item[key]);
};

const extractDescription = (item: IndicatorRawItem) => {
  const key = findFirstKey(item, DESCRIPTION_KEYS);

  if (!key) {
    return undefined;
  }

  const value = item[key];

  if (typeof value === 'string' && value.trim()) {
    return value.trim();
  }

  return undefined;
};

const mapIndicatorItem = (
  item: IndicatorRawItem,
  fallbackTitle: string,
  uniqueKey: string,
): DashboardIndicator => {
  const title = extractTitle(item, fallbackTitle);
  const value = extractValue(item);
  const { label: changeLabel, trend } = extractChange(item);
  const description = extractDescription(item);

  return {
    id: `${uniqueKey}-${title.replace(/\s+/g, '-').toLowerCase()}`,
    title: toTitleCase(title),
    value,
    changeLabel: changeLabel || undefined,
    trend,
    description,
  };
};

const normalizeRecordEntry = (key: string, value: unknown, index: number) => {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return mapIndicatorItem(value as IndicatorRawItem, key, `record-${index}`);
  }

  const item: IndicatorRawItem = { title: key, value };
  return mapIndicatorItem(item, key, `record-${index}`);
};

export const mapIndicatorsResponseToModel = (
  response: IndicatorsResponse,
  sourceKey: string,
): InsightsIndicatorsModel => {
  const data = response.data;

  if (Array.isArray(data)) {
    const items = data.map((item, index) =>
      mapIndicatorItem(item, `Indicator ${index + 1}`, `${sourceKey}-${index}`),
    );

    return { items };
  }

  const entries = Object.entries(data ?? {});
  const items = entries.map(([key, value], index) =>
    normalizeRecordEntry(key, value, index),
  );

  return { items };
};
