import { Outlet, createFileRoute } from '@tanstack/react-router';
import Layout from '@/layout/layout';

export const Route = createFileRoute('/_authenticated/(app)')({
  component: RouteComponent,
  staticData: {
    hideFromBreadcrumb: true,
  },
});

function RouteComponent() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
