 import { useMemo, useState } from "react";
import {
  Layers,
  CheckCircle2,
  Package,
  Trophy,
  Search,
  Download,
  Plus,
  ChevronDown,
  Headphones,
  ShoppingBag,
  Footprints,
  Lamp,
  Dumbbell,
  Sparkles,
  PenLine,
  Tent,
} from "lucide-react";

const TOTAL_CATEGORIES = 12;

const stats = [
  {
    label: "Total categories",
    value: "12",
    sub: "+1 this month",
    subClass: "text-emerald-600 dark:text-emerald-400",
    icon: Layers,
    tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  },
  {
    label: "Active categories",
    value: "10",
    sub: "83% of total",
    subClass: "text-emerald-600 dark:text-emerald-400",
    icon: CheckCircle2,
    tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    label: "Products categorized",
    value: "178 / 186",
    sub: "96% coverage",
    subClass: "text-gray-500 dark:text-gray-400",
    icon: Package,
    tint: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300",
  },
  {
    label: "Top category",
    value: "Electronics",
    sub: "34% of revenue",
    subClass: "text-emerald-600 dark:text-emerald-400",
    icon: Trophy,
    tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300",
  },
];

const categories = [
  { name: "Electronics", products: 64, status: "Active", icon: Headphones, tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300" },
  { name: "Accessories", products: 41, status: "Active", icon: ShoppingBag, tint: "bg-pink-50 text-pink-600 dark:bg-pink-500/15 dark:text-pink-300" },
  { name: "Footwear", products: 28, status: "Active", icon: Footprints, tint: "bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-300" },
  { name: "Home", products: 22, status: "Active", icon: Lamp, tint: "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300" },
  { name: "Fitness", products: 19, status: "Active", icon: Dumbbell, tint: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300" },
  { name: "Beauty", products: 16, status: "Active", icon: Sparkles, tint: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" },
  { name: "Stationery", products: 8, status: "Hidden", icon: PenLine, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  { name: "Outdoor", products: 14, status: "Active", icon: Tent, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" },
];

function StatusPill({ status }) {
  const active = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        active
          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-gray-400"}`} />
      {status}
    </span>
  );
}

function exportCsv(rows) {
  const lines = [
    ["Category", "Products", "Status"],
    ...rows.map((c) => [c.name, c.products, c.status]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "categories.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Categories() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((c) => {
      const matchesQuery = c.name.toLowerCase().includes(q);
      const matchesStatus = status === "All statuses" || c.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Categories</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Organize your catalog into browsable categories.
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
          <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            <Plus size={16} />
            New category
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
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
                <p className="truncate text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
                <p className={`text-xs ${s.subClass}`}>{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters + grid */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>
          <div className="relative">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm text-gray-700 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 sm:w-44"
            >
              <option>All statuses</option>
              <option>Active</option>
              <option>Hidden</option>
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">No categories match your search.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.name}
                  className="flex cursor-pointer flex-col items-center rounded-xl border border-gray-200 p-6 text-center transition hover:shadow-md dark:border-gray-700"
                >
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${c.tint}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{c.name}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{c.products} products</p>
                  <div className="mt-3">
                    <StatusPill status={c.status} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
          Showing {filtered.length} of {TOTAL_CATEGORIES} categories
        </p>
      </div>
    </div>
  );
}