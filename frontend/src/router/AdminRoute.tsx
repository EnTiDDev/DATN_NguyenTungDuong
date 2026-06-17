import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../hooks/useApp';

const roleNames = (roles: any[] = []) => roles.map(item => typeof item === 'string' ? item : item?.role?.name || item?.name);

export function AdminRoute() {
  const { user, accessToken } = useAppSelector(state => state.auth);
  if (!accessToken) return <Navigate to="/login" replace />;
  if (!roleNames(user?.roles as any).includes('ADMIN')) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
