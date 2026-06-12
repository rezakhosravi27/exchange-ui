import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/bank-accounts/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/bank/')({
  component: ListView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'Bank' },
    ],
  },
});
