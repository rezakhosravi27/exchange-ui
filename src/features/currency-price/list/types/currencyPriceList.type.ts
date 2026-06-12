import type { PaginationType } from '@/shared/schemas/pagination.schema';
import type { CurrencyPriceType } from './currencyPrice.type';

export type CurrencyPriceListType = {
  data: Array<CurrencyPriceType>;
  pagination: PaginationType;
};
