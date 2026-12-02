import { useMemo, useState } from "react";
import {
  Boxes,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Download,
  SlidersHorizontal,
  ChevronDown,
  X,
  Headphones,
  Briefcase,
  Footprints,
  Watch,
  Coffee,
  Lamp,
  Dumbbell,
  ShoppingBag,
  Mountain,
} from "lucide-react";

const initialItems = [
  { id: 1, name: "Wireless Headphones", sku: "EL-0932", category: "Electronics", inStock: 112, reserved: 8, reorderAt: 25 },
  { id: 2, name: "Leather Backpack", sku: "AC-1041", category: "Accessories", inStock: 86, reserved: 4, reorderAt: 20 },
  { id: 3, name: "Running Sneakers", sku: "FT-2210", category: "Footwear", inStock: 64, reserved: 6, reorderAt: 15 },
  { id: 4, name: "Smart Watch S2", sku: "EL-0817", category: "Electronics", inStock: 41, reserved: 3, reorderAt: 15 },
  { id: 5, name: "Ceramic Mug Set", sku: "HM-2041", category: "Home", inStock: 6, reserved: 1, reorderAt: 20 },
  { id: 6, name: "Desk Lamp Pro", sku: "HM-1187", category: "Home", inStock: 14, reserved: 2, reorderAt: 18 },
  { id: 7, name: "Yoga Mat Plus", sku: "FT-3310", category: "Fitness", inStock: 0, reserved: 0, reorderAt: 15 },
  { id: 8, name: "Canvas Tote", sku: "AC-0552", category: "Accessories", inStock: 203, reserved: 10, reorderAt: 30 },
  { id: 9, name: "Trail Hiking Boots", sku: "FT-4471", category: "Footwear", inStock: 0, reserved: 12, reorderAt: 20 },
  { id: 10, name: "Studio Headphones Pro", sku: "EL-1102", category: "Electronics", inStock: 30, reserved: 0, reorderAt: 10 },
];

const summary = [
  { label: "Total SKUs", value: "186", sub: "Across 12 categories", icon: Boxes, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  { label: "In stock", value: "171", sub: "92% of catalog", icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" },
  { label: "Low stock", value: "9", sub: "Below reorder point", icon: AlertTriangle, tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300" },
  { label: "Out of stock", value: "6", sub: "Hidden from store", icon: XCircle, tint: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300" },
];

const tabs = ["All", "In stock", "Low stock", "Out of stock", "Backordered"];
const categoriesList = ["All categories", "Electronics", "Accessories", "Footwear", "Home", "Fitness"];
const adjustProducts = ["Wireless Headphones", "Leather Backpack", "Ceramic Mug Set", "Yoga Mat Plus"];

// Light colour for the icon box, based on the product's category.
const categoryTints = {
  Electronics: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
  Accessories: "bg-pink-50 text-pink-600 dark:bg-pink-500/15 dark:text-pink-300",
  Footwear: "bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-300",
  Home: "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300",
  Fitness: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300",
};

// Icon shown before each product name.
const productIcons = {
  "Wireless Headphones": Headphones,
  "Leather Backpack": Briefcase,
  "Running Sneakers": Footprints,
  "Smart Watch S2": Watch,
  "Ceramic Mug Set": Coffee,
  "Desk Lamp Pro": Lamp,
  "Yoga Mat Plus": Dumbbell,
  "Canvas Tote": ShoppingBag,
  "Trail Hiking Boots": Mountain,
  "Studio Headphones Pro": Headphones,
};

const statusStyles = {
  "In stock": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  "Low stock": "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  "Out of stock": "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  Backordered: "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
};

// Works out the status from the numbers, so it updates when stock is adjusted.
function deriveStatus(available, reorderAt) {
  if (available < 0) return "Backordered";
  if (available === 0) return "Out of stock";
  if (available <= reorderAt) return "Low stock";
  return "In stock";
}

function exportCsv(rows) {
  const lines = [
    ["Product", "SKU", "Category", "In stock", "Reserved", "Available", "Reorder at", "Status"],
    ...rows.map((r) => [r.name, r.sku, r.category, r.inStock, r.reserved, r.available, r.reorderAt, r.status]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "inventory.csv";
  a.click();
  URL.revokeObjectURL(url);
}

const emptyForm = { product: "", type: "add", qty: "" };

export default function Inventory() {
  const [items, setItems] = useState(initialItems);
  const [tab, setTab] = useState("All");
  const [category, setCategory] = useState("All categories");
  const [selected, setSelected] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const rows = useMemo(
    () =>
      items.map((i) => {
        const available = i.inStock - i.reserved;
        return { ...i, available, status: deriveStatus(available, i.reorderAt) };
      }),
    [items]
  );

  const counts = useMemo(() => {
    const c = { All: rows.length };
    tabs.slice(1).forEach((t) => {
      c[t] = rows.filter((r) => r.status === t).length;
    });
    return c;
  }, [rows]);

  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          (tab === "All" || r.status === tab) &&
          (category === "All categories" || r.category === category)
      ),
    [rows, tab, category]
  );

  const allChecked = filtered.length > 0 && filtered.every((r) => selected.includes(r.id));

  function toggleOne(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleAll() {
    setSelected(allChecked ? [] : filtered.map((r) => r.id));
  }

  function saveAdjustment() {
    const qty = Number(form.qty);
    if (!form.product || form.qty === "" || Number.isNaN(qty) || qty < 0) return;

    setItems((prev) =>
      prev.map((i) => {
        if (i.name !== form.product) return i;
        let next = i.inStock;
        if (form.type === "add") next = i.inStock + qty;
        if (form.type === "remove") next = Math.max(0, i.inStock - qty);
        if (form.type === "set") next = qty;
        return { ...i, inStock: next };
      })
    );
    setModalOpen(false);
    setForm(emptyForm);
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track stock levels across your entire catalog.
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
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <SlidersHorizontal size={16} />
            Adjust stock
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
                <p className="text-xs text-gray-500 dark:text-gray-400">{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table card */}
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        {/* Tabs + category filter */}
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
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm text-gray-700 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 md:w-48"
            >
              {categoriesList.map((c) => (
                <option key={c}>{c}</option>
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
              Mark restocked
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
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">In stock</th>
                <th className="px-4 py-3 text-right">Reserved</th>
                <th className="px-4 py-3 text-right">Available</th>
                <th className="px-4 py-3 text-right">Reorder at</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(r.id)}
                      onChange={() => toggleOne(r.id)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${categoryTints[r.category] || "bg-gray-100 text-gray-600"}`}>
                        {(() => {
                          const ProductIcon = productIcons[r.name] || Boxes;
                          return <ProductIcon size={18} />;
                        })()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{r.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{r.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{r.category}</td>
                  <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{r.inStock}</td>
                  <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{r.reserved}</td>
                  <td
                    className={`px-4 py-3 text-right font-medium ${
                      r.available < 0 ? "text-red-600 dark:text-red-400" : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {r.available}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{r.reorderAt}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[r.status]}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">No items match this filter.</p>
          )}
        </div>

        <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          Showing {filtered.length} of {rows.length} items
        </div>
      </div>

      {/* Adjust stock dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Adjust stock</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Product</label>
            <select
              value={form.product}
              onChange={(e) => setForm({ ...form, product: e.target.value })}
              className="mb-4 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
            >
              <option value="">Select a product…</option>
              {adjustProducts.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>

            <p className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-200">Adjustment type</p>
            <div className="mb-4 flex flex-wrap gap-4 text-sm text-gray-700 dark:text-gray-200">
              {[
                ["add", "Add stock"],
                ["remove", "Remove stock"],
                ["set", "Set exact count"],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="adjustType"
                    value={value}
                    checked={form.type === value}
                    onChange={() => setForm({ ...form, type: value })}
                  />
                  {label}
                </label>
              ))}
            </div>

            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200">Quantity</label>
            <input
              type="number"
              min="0"
              value={form.qty}
              onChange={(e) => setForm({ ...form, qty: e.target.value })}
              className="mb-6 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={saveAdjustment}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Save adjustment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}