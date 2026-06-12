import { mapCurrencyPriceAPIToCurrencyPriceModel } from './currencyPrice.model';
import type { CurrencyPriceListType } from '../types/currencyPriceList.type';
import type { CurrencyPriceListAPIResponseType } from '../types/currencyPriceListAPIResponse.type';

export const mapCurrencyPriceListAPIToCurrencyPriceListModel = (
  currencyPriceListAPIResponse: CurrencyPriceListAPIResponseType,
): CurrencyPriceListType => ({
  data: currencyPriceListAPIResponse.data.map(
    mapCurrencyPriceAPIToCurrencyPriceModel,
  ),
  pagination: currencyPriceListAPIResponse.pagination,
});
