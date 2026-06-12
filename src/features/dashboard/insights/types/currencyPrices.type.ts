import type { currencyPricesResponseSchema } from '../schema/currencyPricesResponse.schema';
import type zod from 'zod';

export type CurrencyPriceRawItem = Record<string, unknown>;

export type CurrencyPricesResponse = zod.infer<
  typeof currencyPricesResponseSchema
>;

export type CurrencyPriceCard = {
  id: string;
  title: string;
  fields: Array<{ label: string; value: string }>;
};

export type CurrencyPricesModel = {
  items: Array<CurrencyPriceCard>;
};
