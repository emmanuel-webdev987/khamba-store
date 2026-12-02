import { useMemo, useState } from "react";
import { Ticket, Repeat, Wallet, Clock, Download, Plus, ChevronDown, X } from "lucide-react";

const initialDiscounts = [
  { id: 1, code: "WELCOME10", description: "First-time customers", type: "Percentage", value: "10% off", used: 642, limit: 1000, expires: "Dec 31, 2026", status: "Active" },
  { id: 2, code: "SAVE20", description: "Orders over $100", type: "Fixed amount", value: "$20 off", used: 190, limit: 500, expires: "Oct 15, 2026", status: "Active" },
  { id: 3, code: "FREESHIP", description: "No minimum", type: "Free shipping", value: "Free shipping", used: 1215, limit: 1500, expires: "No expiry", status: "Active" },
  { id: 4, code: "VIP15", description: "VIP segment only", type: "Percentage", value: "15% off", used: 66, limit: 300, expires: "Nov 30, 2026", status: "Active" },
  { id: 5, code: "BLACKFRI25", description: "Black Friday sale", type: "Percentage", value: "25% off", used: 0, limit: 2000, expires: "Starts Nov 27, 2026", status: "Scheduled" },
  { id: 6, code: "REFER5", description: "Referral reward", type: "Fixed amount", value: "$5 off", used: 470, limit: 1000, expires: "No expiry", status: "Active" },
  { id: 7, code: "SUMMER20", description: "Summer sale", type: "Percentage", value: "20% off", used: 800, limit: 800, expires: "Aug 31, 2026", status: "Expired" },
  { id: 8, code: "SPRING15", description: "Spring launch", type: "Fixed amount", value: "$15 off", used: 368, limit: 400, expires: "May 31, 2026", status: "Expired" },
];

const summary = [
  { label: "Active discounts", value: "14", sub: "+2 this month", subClass: "text-emerald-600 dark:text-emerald-400", icon: Ticket, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  { label: "Total redemptions", value: "2,148", sub: "+312 this week", subClass: "text-emerald-600 dark:text-emerald-400", icon: Repeat, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" },
  { label: "Discount value given", value: "$18,420", sub: "This month", subClass: "text-gray-500 dark:text-gray-400", icon: Wallet, tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300" },
  { label: "Expiring soon", value: "3", sub: "Within 7 days", subClass: "text-amber-600 dark:text-amber-400", icon: Clock, tint: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300" },
];

const tabs = ["All", "Active", "Scheduled", "Expired"];
const typeOptions = ["All types", "Percentage", "Fixed amount", "Free shipping"];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  Expired: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
};

const emptyForm = { code: "", type: "Percentage", value: "", limit: "", expires: "" };

function exportCsv(rows) {
  const lines = [
    ["Code", "Description", "Type", "Value", "Used", "Limit", "Expires", "Status"],
    ...rows.map((d) => [d.code, d.description, d.type, d.value, d.used, d.limit, d.expires, d.status]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "discounts.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Discounts() {
  const [discounts, setDiscounts] = useState(initialDiscounts);
  const [tab, setTab] = useState("All");
  const [type, setType] = useState("All types");
  const [selected, setSelected] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const counts = useMemo(() => {
    const c = { All: discounts.length };
    tabs.slice(1).forEach((t) => {
      c[t] = discounts.filter((d) => d.status === t).length;
    });
    return c;
  }, [discounts]);

  const filtered = useMemo(
    () =>
      discounts.filter(
        (d) =>
          (tab === "All" || d.status === tab) &&
          (type === "All types" || d.type === type)
      ),
    [discounts, tab, type]
  );

  const allChecked = filtered.length > 0 && filtered.every((d) => selected.includes(d.id));

  function toggleOne(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleAll() {
    setSelected(allChecked ? [] : filtered.map((d) => d.id));
  }

  function createDiscount() {
    const code = form.code.trim().toUpperCase();
    if (!code) return;
    const limit = Number(form.limit) || 0;
    let value = "Free shipping";
    if (form.type === "Percentage") value = `${form.value || 0}% off`;
    if (form.type === "Fixed amount") value = `$${form.value || 0} off`;

    setDiscounts((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((d) => d.id)) + 1,
        code,
        description: "",
        type: form.type,
        value,
        used: 0,
        limit,
        expires: form.expires || "No expiry",
        status: "Active",
      },
    ]);
    setForm(emptyForm);
    setModalOpen(false);
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Discounts</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create and manage coupon codes and automatic discounts.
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
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            <Plus size={16} />
            New discount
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

      {/* Table card */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        {/* Status tabs + type filter */}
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
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm text-gray-700 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 md:w-48"
            >
              {typeOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Bulk bar */}
        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 bg-indigo-50 px-4 py-2 text-sm dark:border-gray-700 dark:bg-indigo-500/10">
            <span className="font-medium text-indigo-700 dark:text-indigo-300">{selected.length} selected</span>
            <button className="rounded-md bg-white px-3 py-1 text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200">
              Deactivate
            </button>
            <button
              onClick={() => setSelected([])}
              className="rounded-md px-3 py-1 text-gray-600 hover:bg-white dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Clear selection
            </button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
              <tr>
                <th className="w-10 px-4 py-3">
                  <input type="checkbox" checked={allChecked} onChange={toggleAll} />
                </th>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">Usage</th>
                <th className="px-4 py-3">Expires</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selected.includes(d.id)} onChange={() => toggleOne(d.id)} />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-mono font-semibold text-gray-900 dark:text-white">{d.code}</p>
                    {d.description && <p className="text-xs text-gray-500 dark:text-gray-400">{d.description}</p>}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{d.type}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{d.value}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                    {d.used.toLocaleString("en-US")} / {d.limit.toLocaleString("en-US")} used
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{d.expires}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[d.status]}`}>
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">No discounts match this filter.</p>
          )}
        </div>

        <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          Showing {filtered.length} of {discounts.length} discounts
        </div>
      </div>

      {/* New discount dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">New discount</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Discount code</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm uppercase dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>

            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              >
                <option>Percentage</option>
                <option>Fixed amount</option>
                <option>Free shipping</option>
              </select>
            </div>

            {form.type !== "Free shipping" && (
              <div className="mb-4">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Value</label>
                <input
                  type="number"
                  min="0"
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                />
              </div>
            )}

            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Usage limit</label>
              <input
                type="number"
                min="0"
                value={form.limit}
                onChange={(e) => setForm({ ...form, limit: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>

            <div className="mb-6">
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Expiry date</label>
              <input
                type="date"
                value={form.expires}
                onChange={(e) => setForm({ ...form, expires: e.target.value })}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={createDiscount}
                className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Create discount
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}