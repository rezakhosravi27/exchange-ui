import { createFileRoute, redirect } from '@tanstack/react-router';
import Reports from '@/pages/Reports';
import { UserRole } from '@/shared/types/userRoles.type';

export const Route = createFileRoute('/_authenticated/(app)/reports/')({
  component: Reports,
  beforeLoad({ context }) {
    const role = context.auth?.user?.role;
    if (role?.includes(UserRole.operator)) {
      throw redirect({
        to: '/home',
      });
    }
  },
});
