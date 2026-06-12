import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/swish-account/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/swish/')({
  component: ListView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'Swish' },
    ],
  },
});
