import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Calendar, Car, CheckCircle, CreditCard, FileText, ShieldCheck, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function CustomerPortalPage() {
  const qc = useQueryClient();
  const [feedback, setFeedback] = useState('');

  // Vehicle form
  const [regNo, setRegNo] = useState('');
  const [brand, setBrand] = useState('Hyundai');
  const [modelName, setModelName] = useState('Creta SX');
  const [year, setYear] = useState(2023);
  const [fuelType, setFuelType] = useState('PETROL');
  const [transmission, setTransmission] = useState('AUTOMATIC');

  // Booking form
  const [vehicleId, setVehicleId] = useState('');
  const [branchId, setBranchId] = useState('');
  const [servicePackageId, setServicePackageId] = useState('');
  const [slotDate, setSlotDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [slotTime, setSlotTime] = useState('10:00');
  const [problemDescription, setProblemDescription] = useState('');

  // Support ticket
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const { data: catalog } = useQuery({ queryKey: ['catalog'], queryFn: async () => (await api.get('/catalog')).data.data });
  const { data: vehicles = [] } = useQuery({ queryKey: ['vehicles'], queryFn: async () => (await api.get('/vehicles')).data.data });
  const { data: appointments = [] } = useQuery({ queryKey: ['appointments'], queryFn: async () => (await api.get('/appointments')).data.data });
  const { data: jobCards = [] } = useQuery({ queryKey: ['job-cards'], queryFn: async () => (await api.get('/job-cards')).data.data });
  const { data: estimates = [] } = useQuery({ queryKey: ['estimates'], queryFn: async () => (await api.get('/estimates')).data.data });
  const { data: billing } = useQuery({ queryKey: ['billing'], queryFn: async () => (await api.get('/billing')).data.data });
  const { data: notifications = [] } = useQuery({ queryKey: ['notifications'], queryFn: async () => (await api.get('/notifications')).data.data });
  const { data: tickets = [] } = useQuery({ queryKey: ['tickets'], queryFn: async () => (await api.get('/support/tickets')).data.data });

  useEffect(() => {
    if (!vehicleId && vehicles.length > 0) setVehicleId(vehicles[0]._id);
    if (!branchId && catalog?.branches?.length > 0) setBranchId(catalog.branches[0]._id);
    if (!servicePackageId && catalog?.packages?.length > 0) setServicePackageId(catalog.packages[0]._id);
  }, [vehicles, catalog, vehicleId, branchId, servicePackageId]);

  useEffect(() => {
    const socket = io({ path: '/socket.io', transports: ['websocket', 'polling'] });
    jobCards.forEach((jc: { _id: string }) => socket.emit('join:jobcard', jc._id));
    socket.on('jobcard:updated', () => {
      qc.invalidateQueries({ queryKey: ['job-cards'] });
      qc.invalidateQueries({ queryKey: ['estimates'] });
      qc.invalidateQueries({ queryKey: ['billing'] });
      qc.invalidateQueries({ queryKey: ['notifications'] });
    });
    return () => { socket.disconnect(); };
  }, [jobCards, qc]);

  const addVehicleMut = useMutation({
    mutationFn: () => api.post('/vehicles', { registrationNumber: regNo, brand, modelName, manufacturingYear: year, fuelType, transmission }),
    onSuccess: () => {
      setRegNo('');
      setFeedback('Vehicle added to your garage.');
      qc.invalidateQueries({ queryKey: ['vehicles'] });
    },
    onError: (err: unknown) => setFeedback((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Error registering vehicle'),
  });

  const bookApptMut = useMutation({
    mutationFn: () => api.post('/appointments', { vehicleId, branchId, servicePackageId, slotDate, slotTime, problemDescription }),
    onSuccess: () => {
      setProblemDescription('');
      setFeedback('Service slot booked cleanly.');
      qc.invalidateQueries({ queryKey: ['appointments'] });
      qc.invalidateQueries({ queryKey: ['notifications'] });
    },
    onError: (err: unknown) => setFeedback((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Slot unavailable'),
  });

  const estimateDecisionMut = useMutation({
    mutationFn: ({ id, decision }: { id: string; decision: 'APPROVED' | 'REJECTED' }) =>
      api.post(`/estimates/${id}/approve`, { decision, remarks: decision === 'APPROVED' ? 'Approved via Customer Portal' : 'Needs revision' }),
    onSuccess: () => {
      setFeedback('Estimate decision recorded.');
      qc.invalidateQueries({ queryKey: ['estimates'] });
      qc.invalidateQueries({ queryKey: ['job-cards'] });
    },
  });

  const payMut = useMutation({
    mutationFn: ({ paymentId, simulateFailure }: { paymentId: string; simulateFailure?: boolean }) =>
      api.post('/payments/verify', { paymentId, simulateFailure }),
    onSuccess: (res) => {
      setFeedback(`Payment status: ${res.data.data.payment.status}`);
      qc.invalidateQueries({ queryKey: ['billing'] });
      qc.invalidateQueries({ queryKey: ['job-cards'] });
      qc.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const ticketMut = useMutation({
    mutationFn: () => api.post('/support/tickets', { subject, description }),
    onSuccess: () => {
      setSubject('');
      setDescription('');
      setFeedback('Support ticket raised.');
      qc.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const unread = notifications.filter((n: { isRead: boolean }) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar unreadCount={unread} />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Customer Service &amp; Garage Portal</h1>
            <p className="text-sm text-slate-400">Manage registered vehicles, book workshop slots, approve estimates &amp; pay GST invoices.</p>
          </div>
          {feedback && (
            <div className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-200">
              {feedback}
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Car className="h-5 w-5 text-blue-400" /> My Garage ({vehicles.length})
            </h2>
            <div className="mb-4 grid gap-2 sm:grid-cols-2">
              {vehicles.map((v: { _id: string; registrationNumber: string; brand: string; modelName: string; fuelType: string; odometerKm: number }) => (
                <div key={v._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs">
                  <div className="font-bold text-white">{v.registrationNumber}</div>
                  <div className="text-slate-300">{v.brand} {v.modelName}</div>
                  <div className="mt-1 text-slate-500">{v.fuelType} • {v.odometerKm.toLocaleString()} km</div>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); addVehicleMut.mutate(); }}
              className="grid grid-cols-2 gap-2 border-t border-slate-800 pt-4 text-xs"
            >
              <input required placeholder="Reg No (TS09XY1234)" value={regNo} onChange={(e) => setRegNo(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <input required placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <input required placeholder="Model" value={modelName} onChange={(e) => setModelName(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <input type="number" required value={year} onChange={(e) => setYear(Number(e.target.value))} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <select value={fuelType} onChange={(e) => setFuelType(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                <option value="PETROL">PETROL</option>
                <option value="DIESEL">DIESEL</option>
                <option value="EV">EV</option>
                <option value="HYBRID">HYBRID</option>
              </select>
              <select value={transmission} onChange={(e) => setTransmission(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                <option value="AUTOMATIC">AUTOMATIC</option>
                <option value="MANUAL">MANUAL</option>
              </select>
              <button type="submit" className="col-span-2 rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-500">
                + Register Vehicle
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Calendar className="h-5 w-5 text-emerald-400" /> Book Service Slot
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); bookApptMut.mutate(); }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <select value={vehicleId} onChange={(e) => setVehicleId(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                  {vehicles.map((v: { _id: string; registrationNumber: string; modelName: string }) => (
                    <option key={v._id} value={v._id}>{v.registrationNumber} ({v.modelName})</option>
                  ))}
                </select>
                <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                  {(catalog?.branches || []).map((b: { _id: string; name: string; city: string }) => (
                    <option key={b._id} value={b._id}>{b.name} - {b.city}</option>
                  ))}
                </select>
              </div>
              <select value={servicePackageId} onChange={(e) => setServicePackageId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(catalog?.packages || []).map((p: { _id: string; name: string; estimatedPrice: number }) => (
                  <option key={p._id} value={p._id}>{p.name} — ₹{p.estimatedPrice}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input type="date" value={slotDate} onChange={(e) => setSlotDate(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                <select value={slotTime} onChange={(e) => setSlotTime(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                  {['09:00', '10:00', '11:30', '14:00', '16:00'].map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <input placeholder="Complaints / notes (e.g., brake squeaking)" value={problemDescription} onChange={(e) => setProblemDescription(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button type="submit" className="w-full rounded-lg bg-emerald-600 py-2 font-semibold text-white hover:bg-emerald-500">
                Confirm Appointment Slot
              </button>
            </form>

            <div className="mt-4 space-y-2 border-t border-slate-800 pt-3">
              <div className="text-xs font-semibold text-slate-400">Recent Bookings ({appointments.length})</div>
              {appointments.slice(0, 3).map((a: { _id: string; appointmentNumber: string; slotDate: string; slotTime: string; status: string; vehicleId?: { registrationNumber?: string } }) => (
                <div key={a._id} className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2 text-xs">
                  <span className="text-slate-200">{a.appointmentNumber} • {a.vehicleId?.registrationNumber}</span>
                  <span className="text-slate-400">{a.slotDate} {a.slotTime}</span>
                  <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">{a.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
            <Wrench className="h-5 w-5 text-amber-400" /> Live Job Cards &amp; Estimates Approval
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              {jobCards.map((jc: { _id: string; jobCardNumber: string; status: string; vehicleId?: { registrationNumber?: string; modelName?: string }; timeline?: Array<{ status: string; notes: string }> }) => (
                <div key={jc._id} className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{jc.jobCardNumber} — {jc.vehicleId?.registrationNumber} ({jc.vehicleId?.modelName})</span>
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">{jc.status}</span>
                  </div>
                  <div className="mt-2 space-y-1 text-slate-400">
                    {(jc.timeline || []).slice(-3).map((t, idx) => (
                      <div key={idx}>• <span className="text-slate-300">{t.status}</span>: {t.notes}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {estimates.map((est: { _id: string; estimateNumber: string; versionNumber: number; status: string; totalAmount: number; laborCharge: number; partsCharge: number; taxAmount: number }) => (
                <div key={est._id} className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{est.estimateNumber} (v{est.versionNumber})</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-sky-300">{est.status}</span>
                  </div>
                  <div className="mt-1 text-slate-400">
                    Labor ₹{est.laborCharge} + Parts ₹{est.partsCharge} + GST ₹{est.taxAmount} = <strong className="text-white">₹{est.totalAmount}</strong>
                  </div>
                  {est.status === 'PENDING' && (
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => estimateDecisionMut.mutate({ id: est._id, decision: 'APPROVED' })} className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-500">Approve</button>
                      <button onClick={() => estimateDecisionMut.mutate({ id: est._id, decision: 'REJECTED' })} className="rounded bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-500">Reject</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <CreditCard className="h-5 w-5 text-emerald-400" /> Invoices, Razorpay &amp; Warranties
            </h2>
            <div className="space-y-3 text-xs">
              {(billing?.payments || []).map((p: { _id: string; providerOrderId: string; amount: number; status: string; provider: string }) => (
                <div key={p._id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div>
                    <div className="font-bold text-white">{p.providerOrderId} • ₹{p.amount}</div>
                    <div className="text-slate-400">{p.provider} • Status: {p.status}</div>
                  </div>
                  {p.status !== 'PAID' ? (
                    <div className="flex gap-2">
                      <button onClick={() => payMut.mutate({ paymentId: p._id })} className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-500">Pay Now</button>
                      <button onClick={() => payMut.mutate({ paymentId: p._id, simulateFailure: true })} className="rounded border border-rose-600/50 px-2 py-1.5 text-rose-300">Sim Fail</button>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-1 font-semibold text-emerald-300">
                      <CheckCircle className="h-3.5 w-3.5" /> PAID
                    </span>
                  )}
                </div>
              ))}
              {(billing?.warranties || []).map((w: { _id: string; warrantyNumber: string; coverageSummary: string; validUntil: string }) => (
                <div key={w._id} className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-emerald-200">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <div>
                    <div className="font-semibold">{w.warrantyNumber}</div>
                    <div className="text-[11px] text-emerald-300/80">{w.coverageSummary} (Until {new Date(w.validUntil).toLocaleDateString()})</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <FileText className="h-5 w-5 text-sky-400" /> Support Desk ({tickets.length})
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); ticketMut.mutate(); }} className="space-y-2 text-xs">
              <input required placeholder="Ticket Subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <textarea required rows={2} placeholder="Describe concern or invoice question..." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button type="submit" className="rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-500">Raise Ticket</button>
            </form>
            <div className="mt-4 space-y-2 text-xs">
              {tickets.slice(0, 3).map((t: { _id: string; ticketNumber: string; subject: string; status: string }) => (
                <div key={t._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2">
                  <span className="text-slate-200">{t.ticketNumber}: {t.subject}</span>
                  <span className="text-sky-300">{t.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
