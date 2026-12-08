import { useQuery } from '@tanstack/react-query';
import { BarChart3, Boxes, ClipboardList, IndianRupee, Wrench } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function CenterAdminPortalPage() {
  const { data: analytics } = useQuery({ queryKey: ['admin-analytics'], queryFn: async () => (await api.get('/admin/analytics')).data.data });
  const { data: invData } = useQuery({ queryKey: ['inventory-parts'], queryFn: async () => (await api.get('/inventory/parts')).data.data });
  const { data: jobCards = [] } = useQuery({ queryKey: ['job-cards'], queryFn: async () => (await api.get('/job-cards')).data.data });

  const kpis = analytics?.kpis;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Service Center Operations &amp; Inventory Admin</h1>
          <p className="text-sm text-slate-400">Monitor bay throughput, spare parts stock alerts, purchase orders, and workshop revenue.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Active Job Cards', val: kpis?.activeJobCards ?? 0, icon: Wrench, color: 'text-blue-400' },
            { label: 'Completed Services', val: kpis?.completedServices ?? 0, icon: ClipboardList, color: 'text-emerald-400' },
            { label: 'Low Stock Parts', val: kpis?.lowStockPartsCount ?? 0, icon: Boxes, color: 'text-rose-400' },
            { label: 'Paid Revenue', val: `₹${(kpis?.totalRevenue ?? 0).toLocaleString()}`, icon: IndianRupee, color: 'text-amber-400' },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{k.label}</span>
                <k.icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div className="mt-2 text-2xl font-bold text-white">{k.val}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 lg:col-span-7">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <BarChart3 className="h-5 w-5 text-blue-400" /> Monthly Workshop Revenue (INR)
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.monthlyRevenue || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                  <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 lg:col-span-5">
            <h2 className="mb-4 text-base font-semibold text-white">Supplier Purchase Orders &amp; Ledger</h2>
            <div className="space-y-2 text-xs">
              {(invData?.purchaseOrders || []).map((po: { _id: string; poNumber: string; quantity: number; totalCost: number; status: string; partId?: { name?: string }; supplierId?: { name?: string } }) => (
                <div key={po._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="flex justify-between font-semibold text-white">
                    <span>{po.poNumber} • {po.partId?.name}</span>
                    <span className="text-emerald-300">{po.status}</span>
                  </div>
                  <div className="mt-1 text-slate-400">{po.supplierId?.name} • Qty {po.quantity} • ₹{po.totalCost.toLocaleString()}</div>
                </div>
              ))}
              {(invData?.transactions || []).slice(0, 4).map((tx: { _id: string; movementType: string; qtyDelta: number; referenceNumber: string; partId?: { name?: string } }) => (
                <div key={tx._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2 text-slate-300">
                  <span>{tx.partId?.name} ({tx.movementType})</span>
                  <span className="font-mono text-amber-300">{tx.qtyDelta > 0 ? `+${tx.qtyDelta}` : tx.qtyDelta} [{tx.referenceNumber}]</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-3 text-base font-semibold text-white">Workshop Job Cards ({jobCards.length})</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {jobCards.map((jc: { _id: string; jobCardNumber: string; status: string; vehicleId?: { registrationNumber?: string; brand?: string; modelName?: string } }) => (
              <div key={jc._id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div>
                  <div className="font-bold text-white">{jc.jobCardNumber}</div>
                  <div className="text-slate-400">{jc.vehicleId?.registrationNumber} • {jc.vehicleId?.brand} {jc.vehicleId?.modelName}</div>
                </div>
                <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">{jc.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
