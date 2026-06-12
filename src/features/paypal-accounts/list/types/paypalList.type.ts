import type { PaypalType } from './paypal.type';
import type { PaginationType } from '@/shared/schemas/pagination.schema';

export type PaypalListType = {
  data: Array<PaypalType>;
  pagination: PaginationType;
};
