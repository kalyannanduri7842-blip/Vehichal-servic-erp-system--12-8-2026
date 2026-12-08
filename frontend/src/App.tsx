import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdvisorPortalPage } from './pages/AdvisorPortalPage';
import { CenterAdminPortalPage } from './pages/CenterAdminPortalPage';
import { CustomerPortalPage } from './pages/CustomerPortalPage';
import { LandingLoginPage } from './pages/LandingLoginPage';
import { MechanicPortalPage } from './pages/MechanicPortalPage';
import { SuperAdminPortalPage } from './pages/SuperAdminPortalPage';
import { RootState, store, UserRole } from './store';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function RoleGuard({ allowed, children }: { allowed: UserRole[]; children: JSX.Element }) {
  const user = useSelector((s: RootState) => s.auth.user);
  if (!user) return <Navigate to="/" replace />;
  if (!allowed.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingLoginPage />} />
      <Route
        path="/customer"
        element={
          <RoleGuard allowed={['CUSTOMER', 'SUPER_ADMIN']}>
            <CustomerPortalPage />
          </RoleGuard>
        }
      />
      <Route
        path="/advisor"
        element={
          <RoleGuard allowed={['SERVICE_ADVISOR', 'SERVICE_CENTER_ADMIN', 'SUPER_ADMIN']}>
            <AdvisorPortalPage />
          </RoleGuard>
        }
      />
      <Route
        path="/mechanic"
        element={
          <RoleGuard allowed={['MECHANIC', 'SERVICE_ADVISOR', 'SERVICE_CENTER_ADMIN', 'SUPER_ADMIN']}>
            <MechanicPortalPage />
          </RoleGuard>
        }
      />
      <Route
        path="/center-admin"
        element={
          <RoleGuard allowed={['SERVICE_CENTER_ADMIN', 'SUPER_ADMIN']}>
            <CenterAdminPortalPage />
          </RoleGuard>
        }
      />
      <Route
        path="/super-admin"
        element={
          <RoleGuard allowed={['SUPER_ADMIN']}>
            <SuperAdminPortalPage />
          </RoleGuard>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
