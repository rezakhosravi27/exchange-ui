import { createFileRoute, redirect } from '@tanstack/react-router';
import LoginView from '@/features/login/view/login-view';

export const Route = createFileRoute('/')({
  component: LoginView,
  beforeLoad: () => {
    throw redirect({ to: '/auth/login' });
  },
  staticData: {
    hideFromBreadcrumb: true,
  },
});
