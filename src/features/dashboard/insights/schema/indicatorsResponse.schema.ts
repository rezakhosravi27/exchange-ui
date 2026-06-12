import z from 'zod';
import {
  customersIndicatorItem,
  tradeIndicatorItem,
} from './indicators.schema';

export const indicatorsResponseSchema = z.object({
  message: z.string(),
  data: z.object({
    customers: customersIndicatorItem,
    trade: tradeIndicatorItem,
  }),
});
