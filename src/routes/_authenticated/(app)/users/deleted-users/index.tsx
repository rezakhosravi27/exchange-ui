import { createFileRoute, redirect } from '@tanstack/react-router';
import DeletedUsers from '@/pages/DeletedUsers';
import { UserRole } from '@/shared/types/userRoles.type';

export const Route = createFileRoute(
  '/_authenticated/(app)/users/deleted-users/',
)({
  component: DeletedUsers,
  beforeLoad: ({ context }) => {
    if (!context.auth.user?.role.includes(UserRole.owner)) {
      throw redirect({ to: '/home' });
    }
  },
  staticData: {
    breadcrumb: [
      { label: 'Users', hideOnMobile: false },
      { label: 'Deleted Users' },
    ],
  },
});
