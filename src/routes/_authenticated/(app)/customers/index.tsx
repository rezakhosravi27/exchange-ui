import { createFileRoute } from '@tanstack/react-router';
import ListView from '@/features/costumers/list/view/ListView';

export const Route = createFileRoute('/_authenticated/(app)/customers/')({
  component: ListView,
  staticData: {
    breadcrumb: 'Customers',
  },
});
