import { useMemo, useState } from "react";
import { Wallet, CheckCircle2, XCircle, Clock, Download, ChevronDown, X } from "lucide-react";

const transactions = [
  { id: "TXN-88213", order: "#10482", name: "Olivia Martin", email: "olivia.martin@mail.com", photo: "women/44", method: "Visa", card: "Visa •• 4242", amount: 249.0, fee: 7.47, date: "Sep 28, 2026, 9:11 AM", status: "Completed" },
  { id: "TXN-88212", order: "#10481", name: "Liam Carter", email: "liam.carter@mail.com", photo: "men/85", method: "PayPal", card: "PayPal", amount: 129.5, fee: 3.89, date: "Sep 28, 2026, 8:45 AM", status: "Pending" },
  { id: "TXN-88211", order: "#10480", name: "Sophia Nguyen", email: "sophia.nguyen@mail.com", photo: "women/68", method: "Mastercard", card: "Mastercard •• 8812", amount: 164.0, fee: 4.92, date: "Sep 27, 2026, 4:06 PM", status: "Completed" },
  { id: "TXN-88210", order: "#10479", name: "Noah Patel", email: "noah.patel@mail.com", photo: "men/75", method: "Visa", card: "Visa •• 1190", amount: 319.0, fee: 0, date: "Sep 27, 2026, 11:21 AM", status: "Failed" },
  { id: "TXN-88209", order: "#10478", name: "Emma Brooks", email: "emma.brooks@mail.com", photo: "women/21", method: "Apple Pay", card: "Apple Pay", amount: 48.0, fee: 1.44, date: "Sep 26, 2026, 2:53 PM", status: "Refunded" },
  { id: "TXN-88208", order: "#10477", name: "Lucas Rivera", email: "lucas.rivera@mail.com", photo: "men/52", method: "PayPal", card: "PayPal", amount: 89.9, fee: 2.7, date: "Sep 26, 2026, 9:32 AM", status: "Completed" },
  { id: "TXN-88207", order: "#10476", name: "Ava Thompson", email: "ava.thompson@mail.com", photo: "women/12", method: "Visa", card: "Visa •• 7743", amount: 212.0, fee: 6.36, date: "Sep 25, 2026, 6:19 PM", status: "Completed" },
  { id: "TXN-88206", order: "#10475", name: "Ethan Kim", email: "ethan.kim@mail.com", photo: "men/22", method: "Apple Pay", card: "Apple Pay", amount: 76.0, fee: 2.28, date: "Sep 25, 2026, 10:03 AM", status: "Completed" },
];

const summary = [
  { label: "Total revenue", value: "$245,450", sub: "+14.9%", subClass: "text-emerald-600 dark:text-emerald-400", icon: Wallet, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  { label: "Successful payments", value: "1,238", sub: "96.4% success rate", subClass: "text-gray-500 dark:text-gray-400", icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" },
  { label: "Failed / refunded", value: "46", sub: "3.6% of total", subClass: "text-gray-500 dark:text-gray-400", icon: XCircle, tint: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300" },
  { label: "Pending payout", value: "$18,240", sub: "Next payout Oct 2", subClass: "text-gray-500 dark:text-gray-400", icon: Clock, tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300" },
];

const methodShare = [
  { name: "Visa", percent: 42, bar: "bg-indigo-500" },
  { name: "Mastercard", percent: 24, bar: "bg-orange-500" },
  { name: "PayPal", percent: 20, bar: "bg-blue-500" },
  { name: "Apple Pay", percent: 14, bar: "bg-gray-700 dark:bg-gray-300" },
];

const payouts = [
  { date: "Sep 25, 2026", type: "Weekly payout", amount: "$52,180", status: "Paid" },
  { date: "Sep 18, 2026", type: "Weekly payout", amount: "$48,920", status: "Paid" },
  { date: "Oct 2, 2026", type: "Weekly payout", amount: "$18,240", status: "Scheduled" },
];

const tabs = ["All", "Completed", "Pending", "Failed", "Refunded"];
const methodOptions = ["All methods", "Visa", "Mastercard", "PayPal", "Apple Pay"];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  Failed: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  Refunded: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
};

const payoutStyles = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
};

function money(n) {
  const abs = Math.abs(n).toLocaleString("en-US", { style: "currency", currency: "USD" });
  return n < 0 ? `-${abs}` : abs;
}

function initialsOf(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// Initials first, with the photo on top. If the photo fails, the initials stay visible.
function Avatar({ name, photo }) {
  return (
    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
      <span className="flex h-full w-full items-center justify-center">{initialsOf(name)}</span>
      <img
        src={`https://randomuser.me/api/portraits/${photo}.jpg`}
        alt={name}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </div>
  );
}

function exportCsv(rows) {
  const lines = [
    ["Transaction", "Order", "Customer", "Email", "Method", "Amount", "Date", "Status"],
    ...rows.map((t) => [t.id, t.order, t.name, t.email, t.card, t.amount, t.date, t.status]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "payments.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Payments() {
  const [tab, setTab] = useState("All");
  const [method, setMethod] = useState("All methods");
  const [selectedId, setSelectedId] = useState(null);

  const counts = useMemo(() => {
    const c = { All: transactions.length };
    tabs.slice(1).forEach((t) => {
      c[t] = transactions.filter((x) => x.status === t).length;
    });
    return c;
  }, []);

  const filtered = useMemo(
    () =>
      transactions.filter(
        (t) =>
          (tab === "All" || t.status === tab) &&
          (method === "All methods" || t.method === method)
      ),
    [tab, method]
  );

  const selected = transactions.find((t) => t.id === selectedId) || null;

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payments</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Monitor transactions, methods and payout status.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportCsv(filtered)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Download size={16} />
            Export CSV
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Request payout
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.tint}`}>
                <Icon size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
                <p className={`text-xs ${s.subClass}`}>{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Method share + payout schedule */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Payment methods</h2>
          <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Last 30 days</p>
          <div className="space-y-4">
            {methodShare.map((m) => (
              <div key={m.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-200">{m.name}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{m.percent}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className={`h-2 rounded-full ${m.bar}`} style={{ width: `${m.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">Payout schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2 text-right">Amount</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {payouts.map((p) => (
                  <tr key={p.date}>
                    <td className="py-3 text-gray-700 dark:text-gray-200">{p.date}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-300">{p.type}</td>
                    <td className="py-3 text-right font-medium text-gray-900 dark:text-white">{p.amount}</td>
                    <td className="py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${payoutStyles[p.status]}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Transactions card */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  tab === t
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                }`}
              >
                {t} ({counts[t]})
              </button>
            ))}
          </div>
          <div className="relative">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm text-gray-700 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 md:w-48"
            >
              {methodOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Transaction</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/40"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 dark:text-white">{t.id}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.order}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={t.name} photo={t.photo} />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{t.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{t.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{t.card}</td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">{money(t.amount)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{t.date}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[t.status]}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-indigo-600 dark:text-indigo-400">#txn-{t.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">No transactions match this filter.</p>
          )}
        </div>

        <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          Showing {filtered.length} of {transactions.length} transactions
        </div>
      </div>

      {/* Transaction detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setSelectedId(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl dark:bg-gray-800"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.id}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Order {selected.order}</p>
              </div>
              <button
                onClick={() => setSelectedId(null)}
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-6 flex items-center gap-3">
              <Avatar name={selected.name} photo={selected.photo} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{selected.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{selected.email}</p>
              </div>
            </div>

            <div className="mb-6 divide-y divide-gray-200 rounded-xl border border-gray-200 dark:divide-gray-700 dark:border-gray-700">
              {[
                ["Order total", money(selected.amount)],
                ["Processing fee", money(-selected.fee)],
                ["Net amount", money(selected.amount - selected.fee)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between px-4 py-3 text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{value}</span>
                </div>
              ))}
            </div>

            <div className="mb-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Payment method</span>
                <span className="text-gray-900 dark:text-white">{selected.card}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Transaction ID</span>
                <span className="text-gray-900 dark:text-white">{selected.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Status</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[selected.status]}`}>
                  {selected.status}
                </span>
              </div>
            </div>

            <button className="w-full rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
              Receipt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}