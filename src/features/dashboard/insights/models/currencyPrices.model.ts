import type {
  CurrencyPriceCard,
  CurrencyPriceRawItem,
  CurrencyPricesModel,
  CurrencyPricesResponse,
} from '../types/currencyPrices.type';

const TITLE_KEYS = ['currency', 'code', 'symbol', 'pair', 'name'];

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 4,
});

const toTitleCase = (value: string) =>
  value
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|\s)\S/g, (match) => match.toUpperCase());

const formatFieldValue = (value: unknown): string => {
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
  } catch (error) {
    return String(value);
  }
};

const extractTitleKey = (item: CurrencyPriceRawItem) => {
  for (const key of TITLE_KEYS) {
    if (key in item && item[key] !== undefined) {
      return key;
    }
  }

  return undefined;
};

const normalizeFields = (item: CurrencyPriceRawItem) => {
  return Object.entries(item)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => ({
      label: toTitleCase(key),
      value: formatFieldValue(value),
    }));
};

const mapCurrencyPriceItem = (
  item: CurrencyPriceRawItem,
  fallbackTitle: string,
  index: number,
): CurrencyPriceCard => {
  const titleKey = extractTitleKey(item);
  const title = titleKey ? item[titleKey] : fallbackTitle;
  const stringTitle =
    typeof title === 'string' && title.trim() ? title.trim() : fallbackTitle;

  return {
    id: `currency-price-${index}`,
    title: toTitleCase(stringTitle),
    fields: normalizeFields(item),
  };
};

const normalizeRecordData = (data: Record<string, unknown>) => {
  return Object.entries(data).map(([key, value], index) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return mapCurrencyPriceItem(
        value as CurrencyPriceRawItem,
        key,
        index,
      );
    }

    return mapCurrencyPriceItem({ label: key, value }, key, index);
  });
};

export const mapCurrencyPricesResponseToModel = (
  response: CurrencyPricesResponse,
): CurrencyPricesModel => {
  const data = response.data;

  if (Array.isArray(data)) {
    const items = data.map((item, index) =>
      mapCurrencyPriceItem(
        item,
        `Currency ${index + 1}`,
        index,
      ),
    );

    return { items };
  }

  return { items: normalizeRecordData(data ?? {}) };
};
