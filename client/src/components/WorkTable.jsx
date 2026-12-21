import { formatMoney, getUnit, formatDate } from "../data/trades.js";

function WorkTable({ works, onPay, busy }) {
  if (works.length === 0) {
    return <p className="rounded-xl border border-dashed border-stone-300 px-5 py-12 text-center text-sm text-stone-500">No work records yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200">
      <table className="w-full border-collapse">
        <thead className="bg-stone-50">
          <tr>
            <th className="table-heading">Worker / trade</th>
            <th className="table-heading">Work dates</th>
            <th className="table-heading">Quantity / rate</th>
            <th className="table-heading">Amount</th>
            <th className="table-heading">Status</th>
            <th className="table-heading">Payment</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {works.map((work) => {
            let statusClass = "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800";
            if (work.status === "Paid") {
              statusClass = "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800";
            }
            return (
              <tr key={work._id}>
                <td className="table-cell"><p className="font-semibold">{work.workerName}</p><p className="mt-1 text-xs text-stone-500">{work.trade} · {work.workerPhone}</p></td>
                <td className="table-cell"><p>{formatDate(work.startDate)}</p><p className="mt-1 text-xs text-stone-500">to {formatDate(work.endDate)}</p></td>
                <td className="table-cell"><p>{work.quantity} {getUnit(work.trade)}</p><p className="mt-1 text-xs text-stone-500">{formatMoney(work.rate)} / {getUnit(work.trade)}</p></td>
                <td className="table-cell font-semibold">{formatMoney(work.amount)}</td>
                <td className="table-cell"><span className={statusClass}>{work.status}</span></td>
                <td className="table-cell">
                  {work.status === "Paid" && <span className="text-xs text-stone-500">Paid on {formatDate(work.paidOn)}</span>}
                  {work.status === "Pending" && onPay && <button type="button" className="secondary-button" disabled={busy} onClick={() => onPay(work._id)}>Pay</button>}
                  {work.status === "Pending" && !onPay && <span className="text-xs text-stone-500">Awaiting payment</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default WorkTable;
