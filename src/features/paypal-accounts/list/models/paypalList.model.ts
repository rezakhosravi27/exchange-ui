import { mapPaypalAPIToPaypalModel } from './paypal.model';
import type { PaypalListType } from '../types/paypalList.type';
import type { PaypalListAPIResponseType } from '../types/paypalListAPIResponse.type';

export const mapPaypalListAPIToPaypalListModel = (
  paypalListAPIResponse: PaypalListAPIResponseType,
): PaypalListType => ({
  data: paypalListAPIResponse.data.map(mapPaypalAPIToPaypalModel),
  pagination: paypalListAPIResponse.pagination,
});
