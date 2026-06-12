import { createFileRoute } from '@tanstack/react-router';
import CurrencyPrices from '@/pages/CurrencyPrices';

export const Route = createFileRoute('/_authenticated/(app)/currency-prices/')({
  component: CurrencyPrices,
  staticData: {
    breadcrumb: 'Currency Prices',
  },
});
