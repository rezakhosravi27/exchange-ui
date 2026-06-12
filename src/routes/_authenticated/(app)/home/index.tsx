import { createFileRoute } from '@tanstack/react-router';
import Dashboard from '@/pages/Dashboard';

export const Route = createFileRoute('/_authenticated/(app)/home/')({
  component: Dashboard,
  staticData: {
    breadcrumb: 'Dashboard',
  },
});
