import { useEffect, useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { DashboardMeta, getDashboards } from '../api/client';
import { useAuth } from '../auth/AuthContext';

/**
 * Sidebar-free layout for the Home page only.
 * Full-bleed: no sidebar, no top navbar — just the outlet content.
 */
export default function LayoutHome() {
  const { user } = useAuth();
  const location = useLocation();
  const [dashboards, setDashboards] = useState<DashboardMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getDashboards()
      .then(setDashboards)
      .catch(() => setDashboards([]))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  if (user.mustChangePassword && location.pathname !== '/change-password') {
    return <Navigate to="/change-password" replace />;
  }

  return (
    <div className="w-full h-screen overflow-y-auto">
      <Outlet context={{ dashboards, loading }} />
    </div>
  );
}
