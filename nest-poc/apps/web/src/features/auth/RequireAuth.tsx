import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { appRoutes } from '../../lib/routes';

export function RequireAuth() {
  const location = useLocation();
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return <p className="px-6 py-6 text-sm text-ink/70">Checking your session...</p>;
  }

  if (!user) {
    return <Navigate to={appRoutes.signIn} replace state={{ from: location }} />;
  }

  return <Outlet />;
}
