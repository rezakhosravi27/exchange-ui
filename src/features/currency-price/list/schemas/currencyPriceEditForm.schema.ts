import z from 'zod';

export const currencyPriceEditFormSchema = z.object({
  buy_price: z.string().refine((val) => val === '' || /^\d+$/.test(val), {
    message: 'Only numeric digits are allowed.',
  }),
  sell_price: z.string().refine((val) => val === '' || /^\d+$/.test(val), {
    message: 'Only numeric digits are allowed.',
  }),
});
