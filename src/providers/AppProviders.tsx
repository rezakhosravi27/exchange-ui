import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { DirectionProvider } from '@radix-ui/react-direction';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/context/theme-provider';

const queryClient = new QueryClient();

const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="light">
          <DirectionProvider dir="ltr">
            {children}
            <Toaster duration={4000} richColors position="top-center" />
          </DirectionProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </StrictMode>
  );
};

export default AppProviders;
