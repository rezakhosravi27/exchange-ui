import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/zelle-account/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/zelle/')({
  component: ListView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'Zelle' },
    ],
  },
});
