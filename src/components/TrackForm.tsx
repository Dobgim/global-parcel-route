import { useState } from "react";
import { trackShipment, type PublicShipment } from "../lib/api";
import { SearchIcon, CheckIcon } from "./Icons";

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TrackForm() {
  const [value, setValue] = useState("");
  const [shipment, setShipment] = useState<PublicShipment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = value.trim();
    if (!num) return;
    setLoading(true);
    setError(null);
    setShipment(null);
    try {
      const result = await trackShipment(num);
      setShipment(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to track shipment right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon className="h-5 w-5" />
          </span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter your tracking number (e.g. GPR123456)"
            className="w-full rounded-full border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {loading ? "Tracking…" : "Track"}
        </button>
      </form>

      {error && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-center">
          <p className="font-semibold text-navy-800">{error}</p>
          <p className="mt-1 text-sm text-slate-500">
            Please check the number and try again.
          </p>
        </div>
      )}

      {shipment && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-800 px-6 py-4 text-white">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-300">Tracking number</p>
              <p className="font-bold">{shipment.trackingNumber}</p>
            </div>
            <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-500">
              {shipment.status}
            </span>
          </div>

          <div className="grid gap-4 px-6 py-5 text-sm sm:grid-cols-3">
            <Info label="Service" value={shipment.service || "—"} />
            <Info label="From" value={shipment.origin || "—"} />
            <Info label="To" value={shipment.destination || "—"} />
            {shipment.receiverName && <Info label="Recipient" value={shipment.receiverName} />}
            {shipment.estimatedDelivery && (
              <Info label="Estimated delivery" value={shipment.estimatedDelivery} />
            )}
          </div>

          <div className="border-t border-slate-100 px-6 py-5">
            <p className="mb-4 text-sm font-semibold text-navy-800">Tracking history</p>
            {shipment.events.length === 0 ? (
              <p className="text-sm text-slate-500">No tracking updates yet.</p>
            ) : (
              <ol className="space-y-5">
                {shipment.events.map((ev, i) => (
                  <li key={ev.id} className="flex gap-4">
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        i === 0 ? "bg-brand-500 text-white" : "border-2 border-slate-200 text-slate-300"
                      }`}
                    >
                      {i === 0 ? (
                        <CheckIcon className="h-4 w-4" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-slate-300" />
                      )}
                    </span>
                    <div>
                      <p className={`font-semibold ${i === 0 ? "text-navy-800" : "text-slate-600"}`}>
                        {ev.status}
                      </p>
                      <p className="text-xs text-slate-500">
                        {[ev.location, formatTime(ev.timestamp)].filter(Boolean).join(" · ")}
                        {ev.note ? ` — ${ev.note}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 font-medium text-navy-800">{value}</p>
    </div>
  );
}
