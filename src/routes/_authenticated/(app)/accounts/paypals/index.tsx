import { createFileRoute } from '@tanstack/react-router';
import Paypals from '@/pages/Paypals';

export const Route = createFileRoute('/_authenticated/(app)/accounts/paypals/')(
  {
    component: Paypals,
    staticData: {
      breadcrumb: [
        { label: 'Accounts', hideOnMobile: false },
        { label: 'PayPal' },
      ],
    },
  },
);
