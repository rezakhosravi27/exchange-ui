import { currencyPriceItemSchema } from './currencyPriceItem.schema';

export const currencyPriceEditRequest = currencyPriceItemSchema.pick({
  buy_price: true,
  sell_price: true,
  id: true,
});
