import ReactDOM from 'react-dom/client';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import AppProviders from './providers/AppProviders.tsx';
import reportWebVitals from './reportWebVitals.ts';
import '@/shared/styles/global.css';
import '../i18n';
import { AuthProvider, useAuth } from './context/auth.tsx';
import { routeTree } from './routeTree.gen.ts';

export const router = createRouter({
  routeTree,
  context: {
    auth: undefined!,
  },
  defaultPreload: 'intent',
  defaultPreloadDelay: 0,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function InnerApp() {
  const auth = useAuth();
  return <RouterProvider router={router} context={{ auth }} />;
}

const rootElement = document.getElementById('app')!;

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <AppProviders>
      <AuthProvider>
        <InnerApp />
      </AuthProvider>
    </AppProviders>,
  );
}

reportWebVitals();
