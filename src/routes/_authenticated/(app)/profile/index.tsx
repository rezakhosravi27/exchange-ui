import { createFileRoute } from '@tanstack/react-router';
import Profile from '@/pages/Profile';

export const Route = createFileRoute('/_authenticated/(app)/profile/')({
  component: Profile,
  staticData: {
    breadcrumb: 'Profile',
  },
});
