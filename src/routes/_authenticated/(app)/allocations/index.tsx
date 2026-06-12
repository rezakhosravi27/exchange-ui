import { createFileRoute } from '@tanstack/react-router';
import Allocations from '@/pages/Allocations';

export const Route = createFileRoute('/_authenticated/(app)/allocations/')({
  component: Allocations,
  staticData: {
    breadcrumb: 'Allocations',
  },
});
