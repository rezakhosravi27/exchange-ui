import { createFileRoute } from '@tanstack/react-router';
import CreateView from '@/features/bank-accounts/create/view/CreateView';

export const Route = createFileRoute('/_authenticated/(app)/accounts/bank/create/')({
  component: CreateView,
  staticData: {
    breadcrumb: [
      { label: 'Accounts', hideOnMobile: false },
      { label: 'Bank', href: '/accounts/bank' },
      { label: 'Create' },
    ],
  },
});
