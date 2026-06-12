import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/etransfer-account/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/e-transfer/')({
  component: ListView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'E-Transfer' },
    ],
  },
});
