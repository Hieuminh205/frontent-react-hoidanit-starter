import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';

function RouteLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6">
      <div className="flex items-center gap-3 text-sm font-medium text-stone-600" role="status" aria-live="polite">
        <span className="size-5 animate-spin rounded-full border-2 border-stone-300 border-t-moss" />
        Đang kiểm tra phiên đăng nhập…
      </div>
    </main>
  );
}

export default function ProtectedRoute({ allowedRoles }) {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isHydrating = useAuthStore((state) => state.isHydrating);

  if (isHydrating) return <RouteLoading />;
  if (!token || !user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
