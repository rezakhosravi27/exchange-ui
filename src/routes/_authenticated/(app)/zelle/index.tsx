import { createFileRoute, redirect } from '@tanstack/react-router';
import ListView from '@/features/zelle-account/list/view/ListView';
import { UserRole } from '@/shared/types/userRoles.type';

export const Route = createFileRoute('/_authenticated/(app)/zelle/')({
  component: ListView,
  beforeLoad: ({ context }) => {
    if (!context.auth.user?.role.includes(UserRole.owner)) {
      throw redirect({ to: '/home' });
    }
  },
  staticData: {
    breadcrumb: 'Zelle Accounts',
  },
});
