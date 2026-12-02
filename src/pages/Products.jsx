import { useMemo, useState } from "react";
import {
  Download, Plus, Package, PackageCheck, AlertTriangle, PackageX, Search,
  Eye, X, Pencil, Check, Trash2, RotateCw, Headphones, Backpack, Footprints, Watch, Coffee, Lamp, Dumbbell, ShoppingBag,
} from "lucide-react";

const SUMMARY = [
  { label: "Total products", value: "186", note: "+6 this month", icon: Package, tint: "bg-[#eef1fc] dark:bg-indigo-400/10" },
  { label: "Active products", value: "171", note: "92% of catalog", icon: PackageCheck, tint: "bg-[#ecf5ec] dark:bg-emerald-400/10" },
  { label: "Low stock", value: "9", note: "Needs reorder", icon: AlertTriangle, tint: "bg-[#fff3ea] dark:bg-orange-400/10" },
  { label: "Out of stock", value: "6", note: "Hidden from store", icon: PackageX, tint: "bg-[#fdf3c8] dark:bg-yellow-400/10" },
];

// description and revenue come from the live site; descriptions other than Studio Headphones Pro are estimates
const PRODUCTS = [
  { name: "Wireless Headphones", sku: "EL-0932", category: "Electronics", price: "$249.00", stock: 112, status: "Active", sales: 482, revenue: "$59,760", icon: Headphones, tint: "bg-[#eef1fc] dark:bg-indigo-400/10", description: "Over-ear wireless headphones with active noise cancellation, 30-hour battery life and a foldable design for travel." },
  { name: "Leather Backpack", sku: "AC-1041", category: "Accessories", price: "$129.50", stock: 86, status: "Active", sales: 396, revenue: "$45,540", icon: Backpack, tint: "bg-[#fff3ea] dark:bg-orange-400/10", description: "Full-grain leather backpack with a padded 15\" laptop sleeve and brass hardware." },
  { name: "Running Sneakers", sku: "FT-2210", category: "Footwear", price: "$164.00", stock: 64, status: "Active", sales: 351, revenue: "$57,564", icon: Footprints, tint: "bg-[#ecf5ec] dark:bg-emerald-400/10", description: "Lightweight running shoes with breathable mesh upper and responsive foam cushioning." },
  { name: "Smart Watch S2", sku: "EL-0817", category: "Electronics", price: "$319.00", stock: 41, status: "Active", sales: 287, revenue: "$91,553", icon: Watch, tint: "bg-[#f6eef5] dark:bg-fuchsia-400/10", description: "Fitness smartwatch with heart-rate and SpO2 tracking, GPS, and a 5-day battery life." },
  { name: "Ceramic Mug Set", sku: "HM-2041", category: "Home", price: "$48.00", stock: 6, status: "Low stock", sales: 244, revenue: "$11,712", icon: Coffee, tint: "bg-[#fdf3c8] dark:bg-yellow-400/10", description: "Hand-glazed stoneware mug set of 4, dishwasher and microwave safe." },
  { name: "Desk Lamp Pro", sku: "HM-1187", category: "Home", price: "$89.90", stock: 14, status: "Low stock", sales: 178, revenue: "$16,002", icon: Lamp, tint: "bg-[#fdf3c8] dark:bg-yellow-400/10", description: "Dimmable LED desk lamp with USB-C charging port and adjustable color temperature." },
  { name: "Yoga Mat Plus", sku: "FT-3310", category: "Fitness", price: "$59.00", stock: 0, status: "Out of stock", sales: 92, revenue: "$5,428", icon: Dumbbell, tint: "bg-[#ecf5ec] dark:bg-emerald-400/10", description: "Extra-thick non-slip yoga mat with a carry strap, currently out of stock." },
  { name: "Canvas Tote", sku: "AC-0552", category: "Accessories", price: "$36.00", stock: 203, status: "Active", sales: 128, revenue: "$4,608", icon: ShoppingBag, tint: "bg-[#fff3ea] dark:bg-orange-400/10", description: "Heavyweight cotton canvas tote with reinforced handles, printed in-house." },
  { name: "Trail Hiking Boots", sku: "FT-4471", category: "Footwear", price: "$212.00", stock: 58, status: "Active", sales: 76, revenue: "$16,112", icon: Footprints, tint: "bg-[#ecf5ec] dark:bg-emerald-400/10", description: "Waterproof hiking boots with reinforced ankle support and Vibram outsoles." },
  { name: "Studio Headphones Pro", sku: "EL-1102", category: "Electronics", price: "$399.00", stock: 30, status: "Draft", sales: 0, revenue: "$0", icon: Headphones, tint: "bg-[#f6eef5] dark:bg-fuchsia-400/10", description: "Studio-reference headphones, currently in draft — not yet visible to customers." },
];

const TABS = ["All", "Active", "Low stock", "Out of stock", "Draft"];
const CATEGORIES = ["All categories", "Electronics", "Accessories", "Footwear", "Home", "Fitness"];

const STATUS_STYLES = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  "Low stock": "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  "Out of stock": "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
  Draft: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

function Pill({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${STATUS_STYLES[status]}`}>{status}</span>
  );
}

function ProductDrawer({ product, onClose }) {
  if (!product) return null;
  const Icon = product.icon;
  const rows = [
    ["Price", <span key="p" className="font-bold">{product.price}</span>],
    ["Category", product.category],
    ["Stock", product.stock === 0 ? "0 units" : product.stock <= 14 && product.status === "Low stock" ? `${product.stock} units — ${product.stock < 10 ? "reorder soon" : "low"}` : `${product.stock} units`],
    ["Status", <Pill key="s" status={product.status} />],
  ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside className="relative flex h-full w-full max-w-[440px] flex-col overflow-y-auto bg-white dark:bg-[#0f1014]">
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 p-6 dark:border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{product.name}</h2>
            <p className="mt-1 text-[15px] text-gray-500 dark:text-gray-400">SKU {product.sku}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/5"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 space-y-8 p-6">
          <div className={`flex h-24 w-24 items-center justify-center rounded-2xl ${product.tint}`}>
            <Icon size={36} className="text-gray-800 dark:text-gray-100" />
          </div>
          <p className="text-[16px] leading-relaxed text-gray-600 dark:text-gray-300">{product.description}</p>

          <section>
            <h3 className="mb-3 text-[15px] font-semibold text-gray-500 dark:text-gray-400">
              Pricing &amp; stock
            </h3>
            <dl className="divide-y divide-gray-100 dark:divide-white/10">
              {rows.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-3 text-[16px]">
                  <dt className="text-gray-500 dark:text-gray-400">{label}</dt>
                  <dd className="text-gray-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="mb-3 text-[15px] font-semibold text-gray-500 dark:text-gray-400">
              Performance
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200 p-5 dark:border-white/10">
                <p className="text-[15px] text-gray-500 dark:text-gray-400">Units sold</p>
                <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{product.sales}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-5 dark:border-white/10">
                <p className="text-[15px] text-gray-500 dark:text-gray-400">Revenue</p>
                <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{product.revenue}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="flex gap-3 border-t border-gray-200 p-6 dark:border-white/10">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-gray-200 px-5 py-3 text-[16px] font-medium text-gray-900 hover:bg-gray-50 dark:border-white/10 dark:text-gray-100 dark:hover:bg-white/5">
            <Pencil size={18} />
            Edit product
          </button>
          {product.status === "Active" && (
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-red-200 px-5 py-3 text-[16px] font-medium text-red-600 hover:bg-red-50 dark:border-red-400/30 dark:text-red-400 dark:hover:bg-red-400/10">
              <Trash2 size={18} />
              Delete
            </button>
          )}
          {(product.status === "Low stock" || product.status === "Out of stock") && (
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#111827] px-5 py-3 text-[16px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
              <RotateCw size={18} />
              Reorder stock
            </button>
          )}
          {product.status === "Draft" && (
            <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#111827] px-5 py-3 text-[16px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
              <Check size={18} />
              Publish
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

export default function Products() {
  const [tab, setTab] = useState("All");
  const [category, setCategory] = useState("All categories");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);
  const [viewing, setViewing] = useState(null);

  const counts = useMemo(() => {
    const c = { All: PRODUCTS.length };
    TABS.slice(1).forEach((t) => (c[t] = PRODUCTS.filter((p) => p.status === t).length));
    return c;
  }, []);

  const visible = PRODUCTS.filter(
    (p) =>
      (tab === "All" || p.status === tab) &&
      (category === "All categories" || p.category === category) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.sku.toLowerCase().includes(query.toLowerCase()))
  );

  const toggleOne = (sku) =>
    setSelected((list) => (list.includes(sku) ? list.filter((x) => x !== sku) : [...list, sku]));

  const allVisibleSelected = visible.length > 0 && visible.every((p) => selected.includes(p.sku));
  const toggleAll = () => setSelected(allVisibleSelected ? [] : visible.map((p) => p.sku));

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white">Products</h1>
          <p className="mt-1 text-[18px] text-gray-500 dark:text-gray-400">
            Manage your catalog, pricing and stock levels.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 text-[17px] font-medium text-gray-900 hover:bg-gray-50 dark:border-white/10 dark:bg-[#16171c] dark:text-gray-100 dark:hover:bg-white/5">
            <Download size={20} />
            Export CSV
          </button>
          <button className="flex h-14 items-center gap-3 rounded-2xl bg-[#111827] px-6 text-[17px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
            <Plus size={20} />
            Add product
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {SUMMARY.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-3xl border border-black/[0.04] p-6 dark:border-white/10 ${s.tint}`}>
              <div className="flex items-start justify-between">
                <p className="text-[17px] text-gray-500 dark:text-gray-400">{s.label}</p>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-gray-900 dark:bg-white/10 dark:text-gray-100">
                  <Icon size={22} />
                </span>
              </div>
              <p className="mt-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">{s.value}</p>
              <p className="mt-4 text-[15px] text-gray-500 dark:text-gray-400">{s.note}</p>
            </div>
          );
        })}
      </div>

      <section className="mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-white/10 dark:bg-[#16171c]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-xl px-4 py-2 text-[15px] font-medium transition-colors ${
                  tab === t
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                }`}
              >
                {t} ({counts[t]})
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 rounded-xl border border-gray-200 bg-white px-3 text-[15px] text-gray-900 dark:border-white/10 dark:bg-[#16171c] dark:text-gray-100"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <div className="flex h-11 w-full max-w-xs items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 dark:border-white/10 dark:bg-white/5">
              <Search size={18} className="text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search product or SKU"
                className="h-full w-full bg-transparent text-[15px] text-gray-900 placeholder:text-gray-400 outline-none dark:text-white"
              />
            </div>
          </div>
        </div>

        {selected.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-indigo-50 px-5 py-3 dark:bg-indigo-400/10">
            <p className="text-[15px] font-medium text-indigo-700 dark:text-indigo-300">{selected.length} selected</p>
            <div className="flex gap-2">
              <button className="rounded-xl bg-white px-4 py-2 text-[15px] font-medium text-gray-900 dark:bg-white/10 dark:text-gray-100">Set active</button>
              <button className="rounded-xl bg-white px-4 py-2 text-[15px] font-medium text-red-600 dark:bg-white/10 dark:text-red-400">Delete</button>
              <button onClick={() => setSelected([])} className="rounded-xl px-4 py-2 text-[15px] font-medium text-gray-600 dark:text-gray-300">Clear selection</button>
            </div>
          </div>
        )}

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-[16px]">
            <thead>
              <tr className="bg-gray-50 text-[15px] font-medium text-gray-500 dark:bg-white/5 dark:text-gray-400">
                <th className="w-12 px-4 py-4">
                  <input type="checkbox" checked={allVisibleSelected} onChange={toggleAll} aria-label="Select all" />
                </th>
                <th className="px-4 py-4 font-medium">Product</th>
                <th className="px-4 py-4 font-medium">Category</th>
                <th className="px-4 py-4 font-medium">Price</th>
                <th className="px-4 py-4 font-medium">Stock</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 font-medium">Sales</th>
                <th className="px-4 py-4 text-right font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => (
                <tr key={p.sku} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 dark:border-white/5 dark:hover:bg-white/5">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(p.sku)}
                      onChange={() => toggleOne(p.sku)}
                      aria-label={`Select ${p.name}`}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900 dark:text-white">{p.name}</p>
                    <p className="text-[14px] text-gray-500 dark:text-gray-400">SKU {p.sku}</p>
                  </td>
                  <td className="px-4 py-4 text-gray-800 dark:text-gray-200">{p.category}</td>
                  <td className="px-4 py-4 font-bold text-gray-900 dark:text-white">{p.price}</td>
                  <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                    {p.stock === 0 ? "0 in stock" : `${p.stock} in stock`}
                  </td>
                  <td className="px-4 py-4">
                    <Pill status={p.status} />
                  </td>
                  <td className="px-4 py-4 text-gray-800 dark:text-gray-200">{p.sales}</td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => setViewing(p)}
                      aria-label={`View ${p.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
                    >
                      <Eye size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-gray-500 dark:text-gray-400">
                    No products match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[15px] text-gray-500 dark:text-gray-400">
          Showing {visible.length} of {PRODUCTS.length} products
        </p>
      </section>

      <ProductDrawer product={viewing} onClose={() => setViewing(null)} />
    </div>
  );
}