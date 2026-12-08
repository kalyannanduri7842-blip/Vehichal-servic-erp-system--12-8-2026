import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckSquare, Cog, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function MechanicPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState('');
  const [partId, setPartId] = useState('');
  const [partQty, setPartQty] = useState(1);
  const [laborHours, setLaborHours] = useState(2.5);
  const [technicalNotes, setTechnicalNotes] = useState('OEM part installed cleanly, torqued to spec & road tested.');
  const [markReadyForDelivery, setMarkReadyForDelivery] = useState(true);

  const { data: tasks = [] } = useQuery({ queryKey: ['mech-tasks'], queryFn: async () => (await api.get('/mechanic/tasks')).data.data });
  const { data: invData } = useQuery({ queryKey: ['inventory-parts'], queryFn: async () => (await api.get('/inventory/parts')).data.data });

  const pendingTasks = tasks.filter((t: { status: string }) => t.status !== 'COMPLETED');

  useEffect(() => {
    if (!selectedTaskId && pendingTasks.length > 0) setSelectedTaskId(pendingTasks[0]._id);
    if (!partId && invData?.parts?.length > 0) setPartId(invData.parts[0]._id);
  }, [pendingTasks, invData, selectedTaskId, partId]);

  const updateMut = useMutation({
    mutationFn: () =>
      api.patch(`/mechanic/tasks/${selectedTaskId}`, {
        partId: partId || undefined,
        partQty: partQty > 0 ? partQty : undefined,
        laborHours,
        technicalNotes,
        markReadyForDelivery,
      }),
    onSuccess: (res) => {
      setMsg(`Task updated • Job Card ${res.data.data.jobCard.jobCardNumber} -> ${res.data.data.jobCard.status}`);
      qc.invalidateQueries({ queryKey: ['mech-tasks'] });
      qc.invalidateQueries({ queryKey: ['inventory-parts'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Task update failed'),
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Mechanic Workshop Bay</h1>
            <p className="text-sm text-slate-400">Execute approved job card tasks, deduct genuine spare parts atomically, and clear vehicles for delivery.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Cog className="h-5 w-5 text-blue-400" /> Complete Work &amp; Issue Spare Parts
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); updateMut.mutate(); }} className="space-y-3 text-xs">
              <select required value={selectedTaskId} onChange={(e) => setSelectedTaskId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {pendingTasks.length === 0 ? <option value="">All assigned tasks completed</option> : pendingTasks.map((t: { _id: string; title: string; jobCardId?: { jobCardNumber?: string; vehicleId?: { registrationNumber?: string } } }) => (
                  <option key={t._id} value={t._id}>{t.jobCardId?.jobCardNumber} ({t.jobCardId?.vehicleId?.registrationNumber}) — {t.title}</option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2">
                <select value={partId} onChange={(e) => setPartId(e.target.value)} className="col-span-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                  <option value="">No spare part consumed</option>
                  {(invData?.parts || []).map((p: { _id: string; partNumber: string; name: string; sellingPrice: number }) => (
                    <option key={p._id} value={p._id}>{p.partNumber} — {p.name} (₹{p.sellingPrice})</option>
                  ))}
                </select>
                <input type="number" min={0} value={partQty} onChange={(e) => setPartQty(Number(e.target.value))} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" placeholder="Qty" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-slate-400">Actual Labor Hours</label>
                  <input type="number" step="0.5" value={laborHours} onChange={(e) => setLaborHours(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
                <label className="mt-5 flex items-center gap-2 text-slate-200">
                  <input type="checkbox" checked={markReadyForDelivery} onChange={(e) => setMarkReadyForDelivery(e.target.checked)} className="rounded" />
                  Mark Quality Checked &amp; Ready
                </label>
              </div>
              <textarea rows={2} value={technicalNotes} onChange={(e) => setTechnicalNotes(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button disabled={!selectedTaskId} type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-500 disabled:opacity-40">
                Complete Task &amp; Record Part Usage
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <CheckSquare className="h-5 w-5 text-emerald-400" /> Assigned Job Tasks ({tasks.length})
            </h2>
            <div className="space-y-2 text-xs">
              {tasks.map((t: { _id: string; title: string; status: string; laborHours: number; jobCardId?: { jobCardNumber?: string; vehicleId?: { registrationNumber?: string } } }) => (
                <div key={t._id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div>
                    <div className="font-semibold text-white">{t.title}</div>
                    <div className="text-slate-400">{t.jobCardId?.jobCardNumber} • {t.jobCardId?.vehicleId?.registrationNumber} • {t.laborHours}h</div>
                  </div>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${t.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
            <Package className="h-5 w-5 text-amber-400" /> Branch Spare Parts Stock Levels
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(invData?.inventory || []).map((inv: { _id: string; availableQty: number; partId?: { name?: string; partNumber?: string; minStockLevel?: number }; branchId?: { name?: string } }) => {
              const low = inv.availableQty <= (inv.partId?.minStockLevel || 5);
              return (
                <div key={inv._id} className={`rounded-xl border p-3 text-xs ${low ? 'border-rose-500/50 bg-rose-500/10' : 'border-slate-800 bg-slate-950'}`}>
                  <div className="font-bold text-white">{inv.partId?.name}</div>
                  <div className="text-slate-400">{inv.partId?.partNumber} • {inv.branchId?.name}</div>
                  <div className="mt-2 font-semibold text-emerald-300">Available: {inv.availableQty} units</div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
