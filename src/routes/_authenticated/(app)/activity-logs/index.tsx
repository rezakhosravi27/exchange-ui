import { createFileRoute, redirect } from '@tanstack/react-router';
import ListView from '@/features/activity-logs/list/view/ListView';
import { UserRole } from '@/shared/types/userRoles.type';

export const Route = createFileRoute('/_authenticated/(app)/activity-logs/')({
  component: ListView,
  beforeLoad({ context }) {
    const role = context.auth?.user?.role;
    if (!role?.includes(UserRole.owner) && !role?.includes(UserRole.operator)) {
      throw redirect({
        to: '/home',
      });
    }
  },
  staticData: {
    breadcrumb: 'Activity Logs',
  },
});
