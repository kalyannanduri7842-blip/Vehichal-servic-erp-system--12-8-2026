import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ClipboardCheck, FileSpreadsheet, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function AdvisorPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');

  // Check-in inspection form
  const [appointmentId, setAppointmentId] = useState('');
  const [odometerKm, setOdometerKm] = useState(25000);
  const [fuelLevelPct, setFuelLevelPct] = useState(60);
  const [exteriorNotes, setExteriorNotes] = useState('No fresh dents, wiper wear noticed');
  const [mechanicId, setMechanicId] = useState('');

  // Estimate form
  const [jobCardId, setJobCardId] = useState('');
  const [laborCharge, setLaborCharge] = useState(1800);
  const [partsCharge, setPartsCharge] = useState(3200);
  const [estimatedHours, setEstimatedHours] = useState(4);
  const [notes, setNotes] = useState('Synthetic oil, filter & brake pad service');

  const { data: catalog } = useQuery({ queryKey: ['catalog'], queryFn: async () => (await api.get('/catalog')).data.data });
  const { data: appointments = [] } = useQuery({ queryKey: ['appointments'], queryFn: async () => (await api.get('/appointments')).data.data });
  const { data: jobCards = [] } = useQuery({ queryKey: ['job-cards'], queryFn: async () => (await api.get('/job-cards')).data.data });
  const { data: estimates = [] } = useQuery({ queryKey: ['estimates'], queryFn: async () => (await api.get('/estimates')).data.data });

  const openAppts = appointments.filter((a: { status: string }) => a.status === 'BOOKED');

  useEffect(() => {
    if (!appointmentId && openAppts.length > 0) setAppointmentId(openAppts[0]._id);
    if (!mechanicId && catalog?.mechanics?.length > 0) setMechanicId(catalog.mechanics[0]._id);
    if (!jobCardId && jobCards.length > 0) setJobCardId(jobCards[0]._id);
  }, [openAppts, catalog, jobCards, appointmentId, mechanicId, jobCardId]);

  const checkInMut = useMutation({
    mutationFn: () => api.post('/job-cards', { appointmentId, odometerKm, fuelLevelPct, exteriorNotes, mechanicId }),
    onSuccess: (res) => {
      setMsg(`Opened Job Card ${res.data.data.jobCardNumber}`);
      qc.invalidateQueries({ queryKey: ['appointments'] });
      qc.invalidateQueries({ queryKey: ['job-cards'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Check-in failed'),
  });

  const estimateMut = useMutation({
    mutationFn: () => api.post('/estimates', { jobCardId, laborCharge, partsCharge, estimatedHours, notes }),
    onSuccess: (res) => {
      setMsg(`Sent Estimate ${res.data.data.estimateNumber} (v${res.data.data.versionNumber})`);
      qc.invalidateQueries({ queryKey: ['estimates'] });
      qc.invalidateQueries({ queryKey: ['job-cards'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Estimate failed'),
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Service Advisor Intake &amp; Estimates</h1>
            <p className="text-sm text-slate-400">Receive vehicles, log intake inspections, generate job cards &amp; issue versioned GST estimates.</p>
          </div>
          {msg && <div className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs text-blue-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <ClipboardCheck className="h-5 w-5 text-emerald-400" /> Vehicle Check-In &amp; Job Card
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); checkInMut.mutate(); }} className="space-y-3 text-xs">
              <select required value={appointmentId} onChange={(e) => setAppointmentId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {openAppts.length === 0 ? <option value="">No pending BOOKED appointments</option> : openAppts.map((a: { _id: string; appointmentNumber: string; vehicleId?: { registrationNumber?: string }; customerId?: { fullName?: string } }) => (
                  <option key={a._id} value={a._id}>{a.appointmentNumber} • {a.vehicleId?.registrationNumber} ({a.customerId?.fullName})</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-slate-400">Odometer (km)</label>
                  <input type="number" value={odometerKm} onChange={(e) => setOdometerKm(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-400">Fuel Level (%)</label>
                  <input type="number" max={100} value={fuelLevelPct} onChange={(e) => setFuelLevelPct(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
              </div>
              <select value={mechanicId} onChange={(e) => setMechanicId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(catalog?.mechanics || []).map((m: { _id: string; fullName: string }) => (
                  <option key={m._id} value={m._id}>Assign Mechanic: {m.fullName}</option>
                ))}
              </select>
              <input value={exteriorNotes} onChange={(e) => setExteriorNotes(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button disabled={!appointmentId} type="submit" className="w-full rounded-lg bg-emerald-600 py-2 font-semibold text-white hover:bg-emerald-500 disabled:opacity-40">
                Open Job Card &amp; Log Inspection
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <FileSpreadsheet className="h-5 w-5 text-blue-400" /> Issue Versioned Estimate
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); estimateMut.mutate(); }} className="space-y-3 text-xs">
              <select required value={jobCardId} onChange={(e) => setJobCardId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {jobCards.map((jc: { _id: string; jobCardNumber: string; status: string; vehicleId?: { registrationNumber?: string } }) => (
                  <option key={jc._id} value={jc._id}>{jc.jobCardNumber} • {jc.vehicleId?.registrationNumber} ({jc.status})</option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block text-slate-400">Labor (₹)</label>
                  <input type="number" value={laborCharge} onChange={(e) => setLaborCharge(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-400">Parts (₹)</label>
                  <input type="number" value={partsCharge} onChange={(e) => setPartsCharge(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-400">Est Hours</label>
                  <input type="number" value={estimatedHours} onChange={(e) => setEstimatedHours(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                </div>
              </div>
              <input value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button disabled={!jobCardId} type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-500 disabled:opacity-40">
                Create &amp; Dispatch Estimate (+18% GST)
              </button>
            </form>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
            <Wrench className="h-5 w-5 text-amber-400" /> Active Job Cards ({jobCards.length}) &amp; Estimates ({estimates.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="py-2">Job Card</th>
                  <th className="py-2">Vehicle</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Mechanic</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {jobCards.map((jc: { _id: string; jobCardNumber: string; status: string; vehicleId?: { registrationNumber?: string; modelName?: string }; customerId?: { fullName?: string }; mechanicId?: { fullName?: string } }) => (
                  <tr key={jc._id}>
                    <td className="py-2.5 font-semibold text-white">{jc.jobCardNumber}</td>
                    <td className="py-2.5 text-slate-300">{jc.vehicleId?.registrationNumber} ({jc.vehicleId?.modelName})</td>
                    <td className="py-2.5 text-slate-300">{jc.customerId?.fullName}</td>
                    <td className="py-2.5 text-slate-400">{jc.mechanicId?.fullName || 'Unassigned'}</td>
                    <td className="py-2.5"><span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-300">{jc.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
