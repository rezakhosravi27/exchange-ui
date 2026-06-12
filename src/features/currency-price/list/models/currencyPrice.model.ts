import type z from 'zod';
import type { currencyPriceAPIItemSchema } from '../schemas/currencyPriceAPIItem.schema';
import type { CurrencyPriceType } from '../types/currencyPrice.type';

export const mapCurrencyPriceAPIToCurrencyPriceModel = (
  currencyPriceAPI: z.infer<typeof currencyPriceAPIItemSchema>,
): CurrencyPriceType => ({
  id: currencyPriceAPI.id,
  currency: currencyPriceAPI.currency,
  currency_id: currencyPriceAPI.currency_id,
  currency_name: currencyPriceAPI.currency_name,
  buy_price: currencyPriceAPI.buy_price,
  sell_price: currencyPriceAPI.sell_price,
  created_at: currencyPriceAPI.created_at,
  updated_at: currencyPriceAPI.updated_at,
});
