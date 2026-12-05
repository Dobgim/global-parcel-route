import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo";
import {
  listShipments,
  createShipment,
  updateShipment,
  deleteShipment,
  addEvent,
  deleteEvent,
  logout,
  type Shipment,
} from "../../lib/api";

const STATUSES = [
  "Pending",
  "Picked up",
  "In transit",
  "Out for delivery",
  "Delivered",
  "On hold",
  "Exception",
];

const emptyForm = {
  trackingNumber: "",
  service: "Express Courier",
  status: "Pending",
  senderName: "",
  receiverName: "",
  receiverEmail: "",
  origin: "",
  destination: "",
  weight: "",
  estimatedDelivery: "",
  note: "",
};

function statusColor(status: string) {
  const s = status.toLowerCase();
  if (s.includes("deliver") && !s.includes("out")) return "bg-green-100 text-green-700";
  if (s.includes("transit") || s.includes("out for")) return "bg-blue-100 text-blue-700";
  if (s.includes("hold") || s.includes("exception")) return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-600";
}

export default function AdminDashboard() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);

  const [selected, setSelected] = useState<Shipment | null>(null);
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setShipments(await listShipments());
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load shipments";
      setError(msg);
      if (msg.toLowerCase().includes("auth") || msg.toLowerCase().includes("session")) {
        logout();
        navigate("/admin/login");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return shipments;
    return shipments.filter(
      (s) =>
        s.trackingNumber.toLowerCase().includes(q) ||
        s.receiverName.toLowerCase().includes(q) ||
        s.destination.toLowerCase().includes(q) ||
        s.status.toLowerCase().includes(q)
    );
  }, [shipments, search]);

  function openNew() {
    setForm({ ...emptyForm });
    setEditingId(null);
    setFormOpen(true);
  }

  function openEdit(s: Shipment) {
    setForm({
      trackingNumber: s.trackingNumber,
      service: s.service,
      status: s.status,
      senderName: s.senderName,
      receiverName: s.receiverName,
      receiverEmail: s.receiverEmail,
      origin: s.origin,
      destination: s.destination,
      weight: s.weight,
      estimatedDelivery: s.estimatedDelivery,
      note: s.note,
    });
    setEditingId(s.id);
    setFormOpen(true);
  }

  async function saveForm(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        await updateShipment(editingId, form);
      } else {
        await createShipment(form);
      }
      setFormOpen(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save shipment");
    } finally {
      setSaving(false);
    }
  }

  async function remove(s: Shipment) {
    if (!confirm(`Delete shipment ${s.trackingNumber}? This cannot be undone.`)) return;
    try {
      await deleteShipment(s.id);
      if (selected?.id === s.id) setSelected(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  function doLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo />
          <div className="flex items-center gap-3 text-sm">
            <Link to="/" className="font-medium text-slate-600 hover:text-brand-600">
              View site
            </Link>
            <button
              onClick={doLogout}
              className="rounded-full bg-navy-800 px-4 py-2 font-semibold text-white transition hover:bg-navy-700"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-navy-800">Shipments</h1>
            <p className="text-sm text-slate-500">{shipments.length} total</p>
          </div>
          <button
            onClick={openNew}
            className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            New shipment
          </button>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by tracking number, recipient, destination or status…"
          className="mt-5 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        />

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="mt-10 text-center text-slate-500">Loading…</p>
        ) : filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-semibold text-navy-800">No shipments yet</p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first shipment to generate a tracking number.
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Tracking #</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Recipient</th>
                  <th className="hidden px-4 py-3 md:table-cell">Destination</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-navy-800">{s.trackingNumber}</td>
                    <td className="hidden px-4 py-3 text-slate-600 sm:table-cell">{s.receiverName || "—"}</td>
                    <td className="hidden px-4 py-3 text-slate-600 md:table-cell">{s.destination || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColor(s.status)}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setSelected(s)} className="rounded-md px-2 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-500/10">
                          Updates
                        </button>
                        <button onClick={() => openEdit(s)} className="rounded-md px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100">
                          Edit
                        </button>
                        <button onClick={() => remove(s)} className="rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {formOpen && (
        <ShipmentForm
          form={form}
          setForm={setForm}
          onClose={() => setFormOpen(false)}
          onSubmit={saveForm}
          saving={saving}
          editing={Boolean(editingId)}
        />
      )}

      {selected && (
        <EventsDrawer
          shipment={selected}
          onClose={() => setSelected(null)}
          onChanged={async () => {
            await load();
            const fresh = (await listShipments()).find((x) => x.id === selected.id) || null;
            setSelected(fresh);
          }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
function Field({
  label,
  name,
  form,
  setForm,
  type = "text",
  placeholder = "",
}: {
  label: string;
  name: keyof typeof emptyForm;
  form: typeof emptyForm;
  setForm: (f: typeof emptyForm) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
      <input
        type={type}
        value={form[name]}
        placeholder={placeholder}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      />
    </label>
  );
}

function ShipmentForm({
  form,
  setForm,
  onClose,
  onSubmit,
  saving,
  editing,
}: {
  form: typeof emptyForm;
  setForm: (f: typeof emptyForm) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  saving: boolean;
  editing: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy-900/60 p-4">
      <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-bold text-navy-800">{editing ? "Edit shipment" : "New shipment"}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label="Close">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4 px-6 py-5 sm:grid-cols-2">
          <Field label="Tracking number" name="trackingNumber" form={form} setForm={setForm} placeholder="Auto-generated if blank" />
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Status</span>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <Field label="Service" name="service" form={form} setForm={setForm} />
          <Field label="Weight" name="weight" form={form} setForm={setForm} placeholder="e.g. 2.5 kg" />
          <Field label="Sender name" name="senderName" form={form} setForm={setForm} />
          <Field label="Recipient name" name="receiverName" form={form} setForm={setForm} />
          <Field label="Recipient email" name="receiverEmail" form={form} setForm={setForm} type="email" />
          <Field label="Estimated delivery" name="estimatedDelivery" form={form} setForm={setForm} placeholder="e.g. 3–5 business days" />
          <Field label="Origin" name="origin" form={form} setForm={setForm} />
          <Field label="Destination" name="destination" form={form} setForm={setForm} />
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Note</span>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows={2}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>
          <div className="flex justify-end gap-3 sm:col-span-2">
            <button type="button" onClick={onClose} className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">
              {saving ? "Saving…" : editing ? "Save changes" : "Create shipment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EventsDrawer({
  shipment,
  onClose,
  onChanged,
}: {
  shipment: Shipment;
  onClose: () => void;
  onChanged: () => void;
}) {
  const [status, setStatus] = useState(STATUSES[0]);
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      await addEvent(shipment.id, { status, location, note });
      setLocation("");
      setNote("");
      onChanged();
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Failed to add update");
    } finally {
      setBusy(false);
    }
  }

  async function removeEvent(eventId: string) {
    try {
      await deleteEvent(shipment.id, eventId);
      onChanged();
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Failed to delete update");
    }
  }

  const events = (shipment.events || [])
    .slice()
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy-900/60">
      <div className="h-full w-full max-w-md overflow-y-auto bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-navy-800">Tracking updates</h2>
            <p className="text-xs text-slate-500">{shipment.trackingNumber}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600" aria-label="Close">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        <form onSubmit={add} className="space-y-3 border-b border-slate-100 px-6 py-5">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">New status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500">
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (e.g. London Hub)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500" />
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500" />
          {err && <p className="text-sm font-medium text-red-600">{err}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-60">
            {busy ? "Adding…" : "Add update"}
          </button>
        </form>

        <div className="px-6 py-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">History</p>
          {events.length === 0 ? (
            <p className="text-sm text-slate-500">No updates yet.</p>
          ) : (
            <ol className="space-y-4">
              {events.map((ev) => (
                <li key={ev.id} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-navy-800">{ev.status}</p>
                    <p className="text-xs text-slate-500">
                      {[ev.location, new Date(ev.timestamp).toLocaleString()].filter(Boolean).join(" · ")}
                    </p>
                    {ev.note && <p className="mt-0.5 text-xs text-slate-500">{ev.note}</p>}
                  </div>
                  <button onClick={() => removeEvent(ev.id)} className="shrink-0 text-xs font-semibold text-red-600 hover:underline">
                    Remove
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
