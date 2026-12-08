import { Bell, LogOut, ShieldCheck, Wrench } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout, RootState } from '../store';

const ROLE_HOME: Record<string, string> = {
  CUSTOMER: '/customer',
  SERVICE_ADVISOR: '/advisor',
  MECHANIC: '/mechanic',
  SERVICE_CENTER_ADMIN: '/center-admin',
  SUPER_ADMIN: '/super-admin',
};

export function Navbar({ unreadCount = 0 }: { unreadCount?: number }) {
  const user = useSelector((s: RootState) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to={user ? ROLE_HOME[user.role] || '/' : '/'} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white">AUTOCARE PRO</span>
            <span className="ml-2 rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
              ENTERPRISE ERP
            </span>
          </div>
        </Link>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs md:flex">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-medium text-slate-200">{user.fullName}</span>
              <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                {user.role.replace(/_/g, ' ')}
              </span>
            </div>
            <div className="relative flex items-center text-slate-300" title="Notifications">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="text-xs font-medium text-slate-400">
            5 Role Portals • Live Job Tracking • Razorpay &amp; Inventory Control
          </div>
        )}
      </div>
    </header>
  );
}
