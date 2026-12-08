import { useQuery } from '@tanstack/react-query';
import { Car, CheckCircle2, Clock, Shield, Sparkles, Wrench } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';
import { setSession, UserRole } from '../store';

const DEMO_ACCOUNTS: Array<{ label: string; email: string; password: string; role: UserRole; route: string }> = [
  { label: 'Customer Portal', email: 'customer@autocare.com', password: 'Customer@123', role: 'CUSTOMER', route: '/customer' },
  { label: 'Service Advisor', email: 'advisor@autocare.com', password: 'Advisor@123', role: 'SERVICE_ADVISOR', route: '/advisor' },
  { label: 'Mechanic Bay', email: 'mechanic@autocare.com', password: 'Mechanic@123', role: 'MECHANIC', route: '/mechanic' },
  { label: 'Center Admin', email: 'center@autocare.com', password: 'Center@123', role: 'SERVICE_CENTER_ADMIN', route: '/center-admin' },
  { label: 'Super Admin', email: 'admin@autocare.com', password: 'Admin@123', role: 'SUPER_ADMIN', route: '/super-admin' },
];

const ROLE_ROUTE: Record<UserRole, string> = {
  CUSTOMER: '/customer',
  SERVICE_ADVISOR: '/advisor',
  MECHANIC: '/mechanic',
  SERVICE_CENTER_ADMIN: '/center-admin',
  SUPER_ADMIN: '/super-admin',
};

export function LandingLoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('customer@autocare.com');
  const [password, setPassword] = useState('Customer@123');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data: catalog } = useQuery({
    queryKey: ['public-catalog'],
    queryFn: async () => (await api.get('/catalog')).data.data,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload = mode === 'login' ? { email, password } : { fullName, email, phone, password, city };
      const res = await api.post(endpoint, payload);
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(ROLE_ROUTE[user.role as UserRole] || '/customer');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Authentication failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email: acc.email, password: acc.password });
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(acc.route);
    } catch {
      setError('Failed demo login. Check backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-12">
        <section className="space-y-8 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <Sparkles className="h-3.5 w-3.5" /> Multi-Center Automotive Workshop &amp; Fleet Operations
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            End-to-End Vehicle Service, <span className="text-blue-400">Job Card &amp; Spare Parts ERP</span>
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            Digitize customer appointments, multi-point inspections, versioned cost estimates, mechanic bay execution,
            zero-negative spare part inventory, GST invoicing, and warranty tracking across every workshop branch.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Car, title: 'Digital Job Cards', desc: 'Real-time Socket.IO vehicle status milestones from check-in to delivery.' },
              { icon: Wrench, title: 'Inventory Safety', desc: 'Atomic spare part reservations prevent overselling or negative stock.' },
              { icon: Shield, title: 'GST & Warranties', desc: 'Versioned estimate approvals, Razorpay verification, and 6-month warranties.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <item.icon className="mb-2 h-5 w-5 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                Service Packages ({catalog?.packages?.length || 0})
              </h2>
              <span className="text-xs text-slate-400">{catalog?.branches?.length || 0} Active Branches</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(catalog?.packages || []).slice(0, 4).map((pkg: { _id: string; name: string; estimatedPrice: number; durationMinutes: number; checklistItems?: string[] }) => (
                <div key={pkg._id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{pkg.name}</span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-300">
                      ₹{pkg.estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {pkg.durationMinutes} mins</span>
                    <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-blue-400" /> {pkg.checklistItems?.length || 4} checks</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="mb-5 flex rounded-lg bg-slate-950 p-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 rounded-md py-2 text-xs font-semibold ${mode === 'login' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 rounded-md py-2 text-xs font-semibold ${mode === 'register' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
              >
                New Customer
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
                    <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" placeholder="Aarav Sharma" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">Phone</label>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" placeholder="9876543210" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">City</label>
                      <input value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : mode === 'login' ? 'Sign In to Workspace' : 'Create Customer Account'}
              </button>
            </form>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                1-Click Role Demo Portals
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    disabled={loading}
                    onClick={() => quickLogin(acc)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-left text-xs hover:border-blue-500 hover:bg-slate-800"
                  >
                    <div className="font-semibold text-white">{acc.label}</div>
                    <div className="truncate text-[10px] text-slate-400">{acc.email}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
