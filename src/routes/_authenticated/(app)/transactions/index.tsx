import { createFileRoute } from '@tanstack/react-router';
import Transactions from '@/pages/Transactions';

export const Route = createFileRoute('/_authenticated/(app)/transactions/')({
  component: Transactions,
  staticData: {
    breadcrumb: 'Transactions',
  },
});
