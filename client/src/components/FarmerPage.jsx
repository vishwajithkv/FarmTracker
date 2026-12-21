import { useState } from "react";
import { formatMoney, getUnit } from "../data/trades.js";
import WorkTable from "./WorkTable.jsx";

function FarmerPage({ workers, works, busy, onAddWork, onPay }) {
  const [tab, setTab] = useState("Add Work");
  const [workerPhone, setWorkerPhone] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const worker = workers.find((item) => item.phone === workerPhone);
  let amount = 0;
  if (worker && Number(quantity) > 0 && Number.isFinite(Number(quantity))) {
    amount = Math.round(worker.rate * Number(quantity) * 100) / 100;
  }
  let pending = 0;
  for (const work of works) {
    if (work.status === "Pending") {
      pending += work.amount;
    }
  }

  function changeTab(nextTab) {
    setTab(nextTab);
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) {
      return;
    }
    setError("");
    setSuccess("");
    const message = await onAddWork({ workerPhone, startDate, endDate, quantity: Number(quantity) });
    if (message) {
      setError(message);
      return;
    }
    setSuccess("Work saved. You can view it in Payments.");
    setWorkerPhone("");
    setStartDate("");
    setEndDate("");
    setQuantity("");
  }

  async function handlePay(id) {
    if (busy) {
      return;
    }
    setError("");
    setSuccess("");
    const message = await onPay(id);
    if (message) {
      setError(message);
      return;
    }
    setSuccess("Payment marked as paid.");
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="eyebrow">Farmer dashboard</p><h1 className="mt-3 text-3xl font-bold tracking-tight">Keep track of a good day’s work.</h1><p className="mt-2 text-sm text-stone-500">Record work and keep your workers’ payments up to date.</p></div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3"><p className="text-xs font-semibold text-emerald-700">Total pending</p><p className="mt-1 text-2xl font-bold text-emerald-900">{formatMoney(pending)}</p></div>
      </div>
      <div className="mt-8 flex gap-2 border-b border-stone-200" role="group" aria-label="Farmer pages">
        {["Add Work", "Payments"].map((item) => {
          let className = "border-b-2 border-transparent px-5 py-3 text-sm font-semibold text-stone-500 hover:text-emerald-800";
          if (tab === item) {
            className = "border-b-2 border-emerald-800 px-5 py-3 text-sm font-semibold text-emerald-800";
          }
          return <button type="button" key={item} className={className} disabled={busy} aria-pressed={tab === item} onClick={() => changeTab(item)}>{item}</button>;
        })}
      </div>
      {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="mt-5 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800">{success}</p>}
      {tab === "Add Work" && (
        <section className="card mt-6 max-w-3xl">
          <h2 className="text-lg font-bold">Add a work record</h2><p className="mt-1 text-sm text-stone-500">Choose a worker and enter the work details.</p>
          {workers.length === 0 && <p className="mt-4 text-sm text-amber-800">No registered workers yet. A worker needs to register first.</p>}
          <form className="mt-6" onSubmit={handleSubmit}>
            <fieldset disabled={busy} className="space-y-5">
              <label className="label">Worker<select className="field" value={workerPhone} onChange={(event) => setWorkerPhone(event.target.value)} required><option value="">Select a worker</option>{workers.map((item) => <option key={item.phone} value={item.phone}>{item.name} — {item.phone}</option>)}</select></label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="label">Trade<input className="field bg-stone-50" readOnly value={worker?.trade || ""} placeholder="Filled automatically" /></label>
                <label className="label">Rate (₹ / {getUnit(worker?.trade)})<input className="field bg-stone-50" readOnly value={worker?.rate || ""} placeholder="Filled automatically" /></label>
                <label className="label">Start date<input type="date" className="field" value={startDate} onChange={(event) => setStartDate(event.target.value)} required /></label>
                <label className="label">End date<input type="date" className="field" min={startDate} value={endDate} onChange={(event) => setEndDate(event.target.value)} required /></label>
              </div>
              <label className="label">Quantity ({getUnit(worker?.trade)})<input className="field" type="number" min="0.01" step="0.01" value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="Enter quantity" required /></label>
              <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-stone-50 p-5"><div><p className="text-xs text-stone-500">Total amount · quantity × rate</p><p className="mt-1 text-3xl font-bold text-emerald-800">{formatMoney(amount)}</p></div><button className="button" disabled={workers.length === 0 || busy}>{busy && "Saving…"}{!busy && "Save work"}</button></div>
            </fieldset>
          </form>
        </section>
      )}
      {tab === "Payments" && <section className="card mt-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">All work records</h2><span className="text-xs text-stone-500">{works.length} records</span></div><WorkTable works={works} onPay={handlePay} busy={busy} /></section>}
    </main>
  );
}

export default FarmerPage;
