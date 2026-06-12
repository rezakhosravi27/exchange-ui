import { createFileRoute } from '@tanstack/react-router';
import Capacity from '@/pages/Capacity';

export const Route = createFileRoute('/_authenticated/(app)/capacity/')({
  component: Capacity,
  staticData: {
    breadcrumb: 'Capacity',
  },
});
