import { useMemo, useState } from "react";
import { DollarSign, Users, TrendingUp, ShoppingCart, Download, Headphones, Watch, Footprints, Briefcase, Coffee, Boxes } from "lucide-react";
import { ResponsiveContainer, ComposedChart, Area, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";

// ---------- Estimates ----------
// The "Last 7 days" numbers come from the live site.
// Every other date range is estimated from them. Change these to adjust the estimates.
const BASE_7D = { revenue: 245450, sessions: 42860, orders: 1284 };

const TODAY_FACTOR = 1 / 7; // one day out of seven
const MONTH_FACTOR = 30 / 7; // 30 days compared with 7 days
const YEAR_MONTHS = 11; // January to November
const YEAR_RAMP = 0.5; // assumes the store was about half as busy early in the year

const factors = {
  Today: TODAY_FACTOR,
  "Last 7 days": 1,
  "Last 30 days": MONTH_FACTOR,
  "This year": MONTH_FACTOR * YEAR_MONTHS * YEAR_RAMP,
};

// ---------- Base data (last 7 days) ----------
const revenueData7d = [
  { day: "Mon", revenue: 5200, orders: 38 },
  { day: "Tue", revenue: 6100, orders: 45 },
  { day: "Wed", revenue: 4800, orders: 35 },
  { day: "Thu", revenue: 7300, orders: 52 },
  { day: "Fri", revenue: 8200, orders: 61 },
  { day: "Sat", revenue: 9100, orders: 68 },
  { day: "Sun", revenue: 6400, orders: 47 },
];

const summaryMeta = [
  { label: "Total Revenue", icon: DollarSign, tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300", sub7d: "+14.9% vs. last period" },
  { label: "Total Sessions", icon: Users, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300", sub7d: "+9.3% (+3,650 sessions)" },
  { label: "Conversion Rate", icon: TrendingUp, tint: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300", sub7d: "+0.4% vs. 2.6% last period" },
  { label: "Avg. Session Value", icon: ShoppingCart, tint: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300", sub7d: "+6.1% (+$1.65)" },
];

const trafficBase = [
  { name: "Organic Search", sessions: 15910, percent: 38, bar: "bg-indigo-500" },
  { name: "Direct", sessions: 10290, percent: 24, bar: "bg-emerald-500" },
  { name: "Social", sessions: 7715, percent: 18, bar: "bg-pink-500" },
  { name: "Referral", sessions: 5143, percent: 12, bar: "bg-amber-500" },
  { name: "Email", sessions: 3429, percent: 8, bar: "bg-blue-500" },
];

const categorySales = [
  { name: "Electronics", percent: 34, bar: "bg-indigo-500" },
  { name: "Accessories", percent: 22, bar: "bg-pink-500" },
  { name: "Footwear", percent: 18, bar: "bg-green-500" },
  { name: "Home", percent: 16, bar: "bg-yellow-500" },
  { name: "Fitness", percent: 10, bar: "bg-red-500" },
];

// Pie slice colours, in the same order as categorySales.
const pieColors = ["#6366f1", "#ec4899", "#22c55e", "#eab308", "#ef4444"];

const funnelBase = [
  { stage: "Visitors", value: 42860, percent: 100 },
  { stage: "Product views", value: 26400, percent: 61.6 },
  { stage: "Added to cart", value: 8150, percent: 19.0 },
  { stage: "Checkout started", value: 3960, percent: 9.2 },
  { stage: "Purchase", value: 1284, percent: 3.0 },
];

const productsBase = [
  { name: "Wireless Headphones", views: 6240, cart: 1180, purchases: 482, conversion: "7.7%", revenue: 59760 },
  { name: "Smart Watch S2", views: 5910, cart: 905, purchases: 287, conversion: "4.9%", revenue: 91553 },
  { name: "Running Sneakers", views: 4860, cart: 860, purchases: 351, conversion: "7.2%", revenue: 57564 },
  { name: "Leather Backpack", views: 4105, cart: 710, purchases: 396, conversion: "9.7%", revenue: 45540 },
  { name: "Ceramic Mug Set", views: 2340, cart: 410, purchases: 244, conversion: "10.4%", revenue: 11712 },
];

// Logo shown before each product name: icon and light colour.
const productLogos = {
  "Wireless Headphones": { icon: Headphones, tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300" },
  "Smart Watch S2": { icon: Watch, tint: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300" },
  "Running Sneakers": { icon: Footprints, tint: "bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-300" },
  "Leather Backpack": { icon: Briefcase, tint: "bg-pink-50 text-pink-600 dark:bg-pink-500/15 dark:text-pink-300" },
  "Ceramic Mug Set": { icon: Coffee, tint: "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300" },
};

// ---------- Helpers ----------
const scale = (n, f) => Math.round(n * f);
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const num = (n) => Math.round(n).toLocaleString("en-US");

// Builds everything the page shows for one date range.
function buildPeriod(name) {
  const f = factors[name];
  const is7d = name === "Last 7 days";
  const revenue = BASE_7D.revenue * f;
  const sessions = BASE_7D.sessions * f;
  const orders = BASE_7D.orders * f;

  const values = [money(revenue), num(sessions), "3.0%", "$28.60"];
  const summary = summaryMeta.map((m, i) => ({
    ...m,
    value: values[i],
    sub: is7d ? m.sub7d : "Estimated",
  }));

  const traffic = trafficBase.map((t) => ({ ...t, sessions: scale(t.sessions, f) }));
  const funnel = funnelBase.map((s) => ({ ...s, value: scale(s.value, f) }));
  const products = productsBase.map((p) => ({
    ...p,
    views: scale(p.views, f),
    cart: scale(p.cart, f),
    purchases: scale(p.purchases, f),
    revenue: scale(p.revenue, f),
  }));

  let chart;
  if (is7d) {
    chart = revenueData7d.map((d) => ({ label: d.day, revenue: d.revenue, orders: d.orders }));
  } else if (name === "Today") {
    const labels = ["00-04", "04-08", "08-12", "12-16", "16-20", "20-24"];
    const weights = [0.05, 0.08, 0.2, 0.3, 0.25, 0.12];
    chart = weights.map((w, i) => ({ label: labels[i], revenue: revenue * w, orders: orders * w }));
  } else if (name === "Last 30 days") {
    const labels = ["Week 1", "Week 2", "Week 3", "Week 4"];
    const weights = [0.22, 0.24, 0.26, 0.28];
    chart = weights.map((w, i) => ({ label: labels[i], revenue: revenue * w, orders: orders * w }));
  } else {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
    const totalWeight = (YEAR_MONTHS * (YEAR_MONTHS + 1)) / 2; // 1 + 2 + ... + 11
    chart = months.map((m, i) => ({
      label: m,
      revenue: (revenue * (i + 1)) / totalWeight,
      orders: (orders * (i + 1)) / totalWeight,
    }));
  }

  return { summary, traffic, funnel, products, chart };
}

const dateTabs = ["Today", "Last 7 days", "Last 30 days", "This year"];
const rangeTabs = ["7 days", "30 days", "3 months", "12 months"];

function exportCsv(rows) {
  const lines = [
    ["Product", "Views", "Add to cart", "Purchases", "Conversion", "Revenue"],
    ...rows.map((p) => [p.name, p.views, p.cart, p.purchases, p.conversion, p.revenue]),
  ];
  const csv = lines.map((l) => l.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "analytics.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function Analytics() {
  const [dateRange, setDateRange] = useState("Last 7 days");
  const [range, setRange] = useState("7 days");
  const [showRevenue, setShowRevenue] = useState(true);
  const [showOrders, setShowOrders] = useState(true);

  const data = useMemo(() => buildPeriod(dateRange), [dateRange]);

  const card = "rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800";

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              See how your store is performing, from traffic down to purchases.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {dateTabs.map((t) => (
              <button
                key={t}
                onClick={() => setDateRange(t)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  dateRange === t
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => exportCsv(data.products)}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.summary.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className={`flex items-center gap-4 ${card}`}>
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

        {/* Revenue & Orders chart */}
        <div className={card}>
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">Revenue &amp; Orders</h2>
              <div className="mt-2 flex gap-2 text-sm">
                <button
                  onClick={() => setShowRevenue(!showRevenue)}
                  className={`rounded-md px-2.5 py-1 ${showRevenue ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300" : "text-gray-500 dark:text-gray-400"}`}
                >
                  Revenue
                </button>
                <button
                  onClick={() => setShowOrders(!showOrders)}
                  className={`rounded-md px-2.5 py-1 ${showOrders ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : "text-gray-500 dark:text-gray-400"}`}
                >
                  Orders
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {rangeTabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setRange(t)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                    range === t
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data.chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                <Tooltip />
                {showRevenue && (
                  <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#6366f1" fill="#c7d2fe" strokeWidth={2} />
                )}
                {showOrders && <Bar yAxisId="right" dataKey="orders" fill="#34d399" radius={[4, 4, 0, 0]} />}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic + category */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className={card}>
            <h2 className="font-semibold text-gray-900 dark:text-white">Traffic Sources</h2>
            <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">{dateRange}</p>
            <div className="space-y-4">
              {data.traffic.map((t) => (
                <div key={t.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-200">{t.name}</span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {num(t.sessions)} sessions ({t.percent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                    <div className={`h-2 rounded-full ${t.bar}`} style={{ width: `${t.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={card}>
            <h2 className="font-semibold text-gray-900 dark:text-white">Sales by Category</h2>
            <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Share of revenue</p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categorySales}
                    dataKey="percent"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={2}
                    label={({ name, value }) => `${name} ${value}%`}
                    labelLine={false}
                  >
                    {categorySales.map((c, i) => (
                      <Cell key={c.name} fill={pieColors[i % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Funnel */}
        <div className={card}>
          <h2 className="font-semibold text-gray-900 dark:text-white">Conversion Funnel</h2>
          <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">{dateRange}</p>
          <div className="space-y-3">
            {data.funnel.map((f) => (
              <div key={f.stage} className="flex items-center gap-4">
                <span className="w-36 shrink-0 text-sm text-gray-700 dark:text-gray-200">{f.stage}</span>
                <div className="h-6 flex-1 rounded-md bg-gray-100 dark:bg-gray-700">
                  <div
                    className="flex h-6 items-center rounded-md bg-indigo-500 px-2 text-xs font-medium text-white"
                    style={{ width: `${Math.max(f.percent, 4)}%` }}
                  />
                </div>
                <span className="w-32 shrink-0 text-right text-sm text-gray-600 dark:text-gray-300">
                  {num(f.value)} ({f.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top products table */}
        <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Top Products by Performance</h2>
            <a href="#products" className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              View all products
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3 text-right">Views</th>
                  <th className="px-4 py-3 text-right">Add to cart</th>
                  <th className="px-4 py-3 text-right">Purchases</th>
                  <th className="px-4 py-3 text-right">Conversion</th>
                  <th className="px-4 py-3 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {data.products.map((p) => (
                  <tr key={p.name} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {(() => {
                          const logo = productLogos[p.name] || { icon: Boxes, tint: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300" };
                          const LogoIcon = logo.icon;
                          return (
                            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${logo.tint}`}>
                              <LogoIcon size={18} />
                            </div>
                          );
                        })()}
                        <span className="font-medium text-gray-900 dark:text-white">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{num(p.views)}</td>
                    <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{num(p.cart)}</td>
                    <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{num(p.purchases)}</td>
                    <td className="px-4 py-3 text-right text-gray-700 dark:text-gray-200">{p.conversion}</td>
                    <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">{money(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-4 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Khamba Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-gray-900 dark:hover:text-white">Terms</a>
            <a href="#help" className="hover:text-gray-900 dark:hover:text-white">Help &amp; Support</a>
            <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-700">v1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}