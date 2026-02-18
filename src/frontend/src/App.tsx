import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { PhonePage } from './features/phone/PhonePage';
import { Toaster } from '@/components/ui/sonner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-primary">IoT Dashboard</h1>
            <div className="flex gap-4">
              <a
                href="/"
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                Dashboard
              </a>
              <a
                href="/phone"
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                Phone
              </a>
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
      <Toaster />
    </div>
  ),
});

// Dashboard route
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

// Phone route
const phoneRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/phone',
  component: PhonePage,
});

const routeTree = rootRoute.addChildren([dashboardRoute, phoneRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
