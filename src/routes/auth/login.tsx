import { createFileRoute, redirect } from '@tanstack/react-router';
import z from 'zod';
import Login from '@/pages/Login';

const fallback = '/home' as const;

export const Route = createFileRoute('/auth/login')({
  component: Login,
  validateSearch: z.object({
    redirect: z.string().optional().catch(''),
  }),
  beforeLoad: ({ context, search }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect || fallback });
    }
  },
  staticData: {
    breadcrumb: 'Login',
  },
});
