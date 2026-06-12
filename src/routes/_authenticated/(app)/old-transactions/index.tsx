import { createFileRoute } from '@tanstack/react-router';
import OldTransactions from '@/pages/OldTransactions';

export const Route = createFileRoute('/_authenticated/(app)/old-transactions/')({
  component: OldTransactions,
  staticData: {
    breadcrumb: 'Old Transactions',
  },
});

