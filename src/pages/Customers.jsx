import { useMemo, useState } from "react";
import { Users, UserPlus, Repeat, Wallet, Download, Plus, ChevronDown, X } from "lucide-react";

const initialCustomers = [
  { id: 1, name: "Olivia Martin", email: "olivia.martin@mail.com", location: "New York, US", orders: 34, spent: 4820, lastOrder: "2026-09-28", segment: "VIP", photo: "women/44" },
  { id: 2, name: "Liam Carter", email: "liam.carter@mail.com", location: "London, UK", orders: 9, spent: 1290.5, lastOrder: "2026-09-28", segment: "Active", photo: "men/85" },
  { id: 3, name: "Sophia Nguyen", email: "sophia.nguyen@mail.com", location: "Toronto, CA", orders: 41, spent: 6104, lastOrder: "2026-09-27", segment: "VIP", photo: "women/68" },
  { id: 4, name: "Noah Patel", email: "noah.patel@mail.com", location: "Austin, US", orders: 3, spent: 380, lastOrder: "2026-07-02", segment: "At risk", photo: "men/75" },
  { id: 5, name: "Emma Brooks", email: "emma.brooks@mail.com", location: "Berlin, DE", orders: 2, spent: 215, lastOrder: "2026-09-26", segment: "Active", photo: "women/25" },
  { id: 6, name: "Lucas Rivera", email: "lucas.rivera@mail.com", location: "New York, US", orders: 7, spent: 890.9, lastOrder: "2026-09-26", segment: "Active", photo: "men/52" },
  { id: 7, name: "Ava Thompson", email: "ava.thompson@mail.com", location: "Austin, US", orders: 4, spent: 512, lastOrder: "2026-09-25", segment: "Active", photo: "women/12" },
  { id: 8, name: "Ethan Kim", email: "ethan.kim@mail.com", location: "London, UK", orders: 1, spent: 76, lastOrder: "2026-06-14", segment: "At risk", photo: "men/22" },
  { id: 9, name: "Mia Rossi", email: "mia.rossi@mail.com", location: "Berlin, DE", orders: 3, spent: 329.8, lastOrder: "2026-09-24", segment: "Active", photo: "women/90" },
  { id: 10, name: "James Walker", email: "james.walker@mail.com", location: "Toronto, CA", orders: 26, spent: 3990, lastOrder: "2026-09-24", segment: "VIP", photo: "men/61" },
];

const summary = [
  { label: "Total customers", value: "3,214", sub: "+684 this month", icon: Users, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  { label: "New customers", value: "684", sub: "+12.4%", icon: UserPlus, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" },
  { label: "Returning rate", value: "75.1%", sub: "+25.4%", icon: Repeat, tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300" },
  { label: "Avg. lifetime value", value: "$312.40", sub: "+8.9%", icon: Wallet, tint: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300" },
];

const segments = ["All", "VIP", "Active", "At risk"];
const sortOptions = ["Newest first", "Total spent: high to low", "Orders: high to low"];

const segmentStyles = {
  VIP: "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  "At risk": "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
};

const emptyForm = { name: "", email: "", location: "" };

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function formatMoney(n) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function initialsOf(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// Shows initials first, then the photo on top. If the photo fails, the initials stay visible.
function Avatar({ name, photo }) {
  return (
    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
      <span className="flex h-full w-full items-center justify-center">{initialsOf(name)}</span>
      {photo && (
        <img
          src={`https://randomuser.me/api/portraits/${photo}.jpg`}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
    </div>
  );
}

function exportCsv(rows) {
  const lines = [
    ["Customer", "Email", "Location", "Orders", "Total spent", "Last order", "Segment"],
    ...rows.map((c) => [c.name, c.email, c.location, c.orders, c.spent, c.lastOrder || "", c.segment]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "customers.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Customers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [segment, setSegment] = useState("All");
  const [sort, setSort] = useState("Newest first");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const counts = useMemo(() => {
    const c = { All: customers.length };
    segments.slice(1).forEach((s) => {
      c[s] = customers.filter((x) => x.segment === s).length;
    });
    return c;
  }, [customers]);

  const visible = useMemo(() => {
    const rows = customers.filter((c) => segment === "All" || c.segment === segment);
    const sorted = [...rows];
    if (sort === "Newest first") {
      sorted.sort((a, b) => (b.lastOrder || "").localeCompare(a.lastOrder || ""));
    } else if (sort === "Total spent: high to low") {
      sorted.sort((a, b) => b.spent - a.spent);
    } else if (sort === "Orders: high to low") {
      sorted.sort((a, b) => b.orders - a.orders);
    }
    return sorted;
  }, [customers, segment, sort]);

  function addCustomer() {
    if (!form.name.trim() || !form.email.trim()) return;
    setCustomers((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((c) => c.id)) + 1,
        name: form.name.trim(),
        email: form.email.trim(),
        location: form.location.trim(),
        orders: 0,
        spent: 0,
        lastOrder: "",
        segment: "Active",
        photo: null,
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customers</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            See who's buying, and how much they're worth to your store.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportCsv(visible)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <Download size={16} />
            Export CSV
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Plus size={16} />
            Add customer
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
                <p className="text-xs text-emerald-600 dark:text-emerald-400">{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table card */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        {/* Segment tabs + sort */}
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1">
            {segments.map((s) => (
              <button
                key={s}
                onClick={() => setSegment(s)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  segment === s
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                }`}
              >
                {s} ({counts[s]})
              </button>
            ))}
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm text-gray-700 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 md:w-56"
            >
              {sortOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-right">Orders</th>
                <th className="px-4 py-3 text-right">Total spent</th>
                <th className="px-4 py-3">Last order</th>
                <th className="px-4 py-3">Segment</th>
                <th className="px-4 py-3">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {visible.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={c.name} photo={c.photo} />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{c.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{c.location}</td>
                  <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{c.orders}</td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">{formatMoney(c.spent)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatDate(c.lastOrder)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${segmentStyles[c.segment]}`}>
                      {c.segment}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-indigo-600 dark:text-indigo-400">#cust-{c.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">No customers in this segment.</p>
          )}
        </div>

        <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          Showing {visible.length} of {customers.length} customers
        </div>
      </div>

      {/* Add customer dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Add customer</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            {[
              ["name", "Full name", "text"],
              ["email", "Email", "email"],
              ["location", "Location", "text"],
            ].map(([key, label, type]) => (
              <div key={key} className="mb-4">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
                />
              </div>
            ))}

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={addCustomer}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Add customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}