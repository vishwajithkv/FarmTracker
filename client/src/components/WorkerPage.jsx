import { useState } from "react";
import { formatMoney, getUnit, trades } from "../data/trades.js";
import WorkTable from "./WorkTable.jsx";

function WorkerPage({ phone, workers, works, busy, onRegister, onDelete }) {
  const [name, setName] = useState("");
  const [trade, setTrade] = useState("Planting");
  const [rate, setRate] = useState("");
  const [error, setError] = useState("");
  const worker = workers.find((item) => item.phone === phone);
  const workerWorks = works.filter((item) => item.workerPhone === phone);
  let pending = 0;
  let paid = 0;
  for (const work of workerWorks) {
    if (work.status === "Pending") {
      pending += work.amount;
    } else {
      paid += work.amount;
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    if (busy) {
      return;
    }
    setError("");
    if (!name.trim()) {
      setError("Enter your name.");
      return;
    }
    if (!Number.isFinite(Number(rate)) || Number(rate) <= 0) {
      setError("Rate must be above 0.");
      return;
    }
    const message = await onRegister({ phone, name: name.trim(), trade, rate: Number(rate) });
    setError(message);
  }

  async function handleDelete() {
    if (busy) {
      return;
    }
    setError("");
    const message = await onDelete(phone);
    setError(message);
    if (!message) {
      setName("");
      setRate("");
    }
  }

  if (!worker) {
    return (
      <main className="mx-auto max-w-xl px-5 py-10">
        <p className="eyebrow">Worker registration</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Let’s get you registered.</h1>
        <p className="mt-3 text-sm leading-6 text-stone-500">Add your details so the farmer can record your work.</p>
        <form onSubmit={handleRegister} className="card mt-7">
          <fieldset disabled={busy} className="space-y-5">
            <label className="label">Phone number<input className="field bg-stone-50" value={phone} readOnly /></label>
            <label className="label">Full name<input className="field" value={name} onChange={(event) => setName(event.target.value)} required /></label>
            <label className="label">Trade<select className="field" value={trade} onChange={(event) => setTrade(event.target.value)}>{trades.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
            <label className="label">Rate per {getUnit(trade)} (₹)<input className="field" type="number" min="0.01" step="0.01" value={rate} onChange={(event) => setRate(event.target.value)} required /></label>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button className="button w-full" disabled={busy}>{busy && "Saving…"}{!busy && "Register"}</button>
          </fieldset>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="eyebrow">Worker overview</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Hello, {worker.name}.</h1>
      <p className="mt-2 text-sm text-stone-500">Your work and payments, all in one place.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <section className="card"><p className="text-sm text-stone-500">Your registration</p><p className="mt-3 text-lg font-bold">{worker.trade}</p><p className="mt-1 text-sm text-stone-500">{formatMoney(worker.rate)} / {getUnit(worker.trade)} · {phone}</p></section>
        <section className="card border-amber-200 bg-amber-50"><p className="text-sm text-amber-800">Pending payment</p><p className="mt-3 text-3xl font-bold text-amber-900">{formatMoney(pending)}</p></section>
        <section className="card"><p className="text-sm text-stone-500">Total paid</p><p className="mt-3 text-3xl font-bold text-emerald-800">{formatMoney(paid)}</p></section>
      </div>
      <section className="card mt-6"><h2 className="mb-5 text-lg font-bold">Your payment records</h2><WorkTable works={workerWorks} /></section>
      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 p-5">
        <div><h2 className="text-sm font-semibold">Delete registration</h2><p className="mt-1 text-xs text-stone-500">All pending payments must be cleared first.</p></div>
        <button type="button" className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50" disabled={pending > 0 || busy} onClick={handleDelete}>{busy && "Deleting…"}{!busy && "Delete registration"}</button>
      </section>
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    </main>
  );
}

export default WorkerPage;
