import { useState } from "react";
import { demoShipments, type Shipment } from "../data/trackingDemo";
import { SearchIcon, CheckIcon } from "./Icons";

type Result = { kind: "found"; shipment: Shipment } | { kind: "none" } | null;

export default function TrackForm() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const key = value.trim().toUpperCase();
    const shipment = demoShipments[key];
    setResult(shipment ? { kind: "found", shipment } : { kind: "none" });
  };

  return (
    <div className="mx-auto max-w-2xl">
      {/* Honesty notice — remove once real tracking is connected. */}
      <div className="mb-6 rounded-xl border border-amber-accent/40 bg-amber-accent/10 px-4 py-3 text-sm text-navy-800">
        <strong>Demo tracking.</strong> This page currently returns <em>sample data</em> so you can
        see how it looks. Before going live, connect the form to your real shipment system (an API
        or database). Try a sample number: <code className="font-semibold">GPR-DEMO-1001</code>.
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon className="h-5 w-5" />
          </span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter your tracking number"
            className="w-full rounded-full border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Track
        </button>
      </form>

      {result?.kind === "none" && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-center">
          <p className="font-semibold text-navy-800">No shipment found for that number.</p>
          <p className="mt-1 text-sm text-slate-500">
            Check the number and try again, or use the sample number{" "}
            <code className="font-semibold">GPR-DEMO-1001</code> to preview a result.
          </p>
        </div>
      )}

      {result?.kind === "found" && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between bg-navy-800 px-6 py-4 text-white">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-300">Tracking number</p>
              <p className="font-bold">{result.shipment.id}</p>
            </div>
            <span className="rounded-full bg-amber-accent/20 px-3 py-1 text-xs font-semibold text-amber-accent">
              Sample data
            </span>
          </div>

          <div className="grid gap-4 px-6 py-5 text-sm sm:grid-cols-3">
            <Info label="Service" value={result.shipment.service} />
            <Info label="From" value={result.shipment.origin} />
            <Info label="To" value={result.shipment.destination} />
          </div>

          <div className="border-t border-slate-100 px-6 py-5">
            <p className="mb-4 text-sm font-semibold text-navy-800">{result.shipment.estimated}</p>
            <ol className="space-y-5">
              {result.shipment.events.map((ev, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      ev.done ? "bg-brand-500 text-white" : "border-2 border-slate-200 text-slate-300"
                    }`}
                  >
                    {ev.done ? <CheckIcon className="h-4 w-4" /> : <span className="h-2 w-2 rounded-full bg-slate-300" />}
                  </span>
                  <div>
                    <p className={`font-semibold ${ev.done ? "text-navy-800" : "text-slate-400"}`}>
                      {ev.status}
                    </p>
                    <p className="text-xs text-slate-500">
                      {ev.location} · {ev.date}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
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
