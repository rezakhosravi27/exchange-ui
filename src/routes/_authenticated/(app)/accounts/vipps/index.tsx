import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/vipps-accounts/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/vipps/')({
  component: ListView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'Vipps' },
    ],
  },
});
