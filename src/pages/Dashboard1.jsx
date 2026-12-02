import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Backpack,
  CalendarDays,
  ChevronDown,
  Coffee,
  FileChartColumn,
  Footprints,
  Headphones,
  Palette,
  ReceiptText,
  ShoppingBag,
  TrendingUp,
  UserPlus,
  Wallet,
  Watch,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Data                                                                        */
/* -------------------------------------------------------------------------- */

const RANGE_OPTIONS = [
  "Last 7 days",
  "Last 30 days",
  "Last 3 months",
  "Last 12 months",
];

const STATS = [
  {
    label: "Total Revenue",
    value: "$245,450",
    change: "+14.9%",
    note: "vs. $213,620 last period",
    icon: Wallet,
    tint: "bg-[#fff3ea] dark:bg-orange-400/10",
  },
  {
    label: "Total Orders",
    value: "1,284",
    change: "+8.2%",
    note: "+97 orders",
    icon: ShoppingBag,
    tint: "bg-[#ecf5ec] dark:bg-emerald-400/10",
  },
  {
    label: "New Customers",
    value: "684",
    change: "+12.4%",
    note: "+75 this week",
    icon: UserPlus,
    tint: "bg-[#eef1fc] dark:bg-indigo-400/10",
  },
  {
    label: "Average Order Value",
    value: "$192.40",
    change: "+5.7%",
    note: "+$10.35",
    icon: ReceiptText,
    tint: "bg-[#f6eef5] dark:bg-fuchsia-400/10",
  },
];

function makeSeries(labels, revBase, revSpan, ordBase, ordSpan) {
  const n = labels.length;

  return labels.map((label, i) => {
    const t = i / (n - 1 || 1);
    const wave = Math.sin(i * 1.7) * 0.18;
    const trend = t * 0.75 + wave;

    return {
      label,
      revenue: Math.round(
        revBase + revSpan * Math.max(0.02, Math.min(1, trend))
      ),
      orders: Math.round(
        ordBase +
          ordSpan *
            Math.max(
              0.1,
              Math.min(1, t * 0.7 + 0.3 + Math.cos(i * 1.3) * 0.12)
            )
      ),
    };
  });
}

const days30 = Array.from({ length: 30 }, (_, i) => String(i + 1));
const weeks12 = Array.from({ length: 12 }, (_, i) => `W${i + 1}`);
const months12 = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const SALES = {
  "7 days": {
    data: [
      { label: "Mon", revenue: 29000, orders: 142 },
      { label: "Tue", revenue: 31600, orders: 160 },
      { label: "Wed", revenue: 26600, orders: 138 },
      { label: "Thu", revenue: 35800, orders: 181 },
      { label: "Fri", revenue: 38800, orders: 198 },
      { label: "Sat", revenue: 41800, orders: 214 },
      { label: "Sun", revenue: 42500, orders: 252 },
    ],
    rev: [26000, 44000, 2000],
    ord: [0, 300, 50],
  },

  "30 days": {
    data: makeSeries(days30, 24000, 20000, 90, 190),
    rev: [20000, 48000, 4000],
    ord: [0, 300, 50],
  },

  "3 months": {
    data: makeSeries(weeks12, 150000, 120000, 700, 900),
    rev: [140000, 280000, 20000],
    ord: [0, 1600, 200],
  },

  "12 months": {
    data: makeSeries(months12, 420000, 380000, 2400, 2600),
    rev: [400000, 820000, 60000],
    ord: [0, 5000, 1000],
  },
};

/* Correct customer image URLs */

const ORDERS = [
  {
    id: "#10482",
    name: "Olivia Martin",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    product: "Wireless Headphones",
    date: "Sep 28, 2026",
    amount: "$249.00",
    payment: "Visa",
    status: "Delivered",
  },
  {
    id: "#10481",
    name: "Liam Carter",
    img: "https://randomuser.me/api/portraits/men/85.jpg",
    product: "Leather Backpack",
    date: "Sep 28, 2026",
    amount: "$129.50",
    payment: "PayPal",
    status: "Shipped",
  },
  {
    id: "#10480",
    name: "Sophia Nguyen",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    product: "Running Sneakers",
    date: "Sep 27, 2026",
    amount: "$164.00",
    payment: "Mastercard",
    status: "Processing",
  },
  {
    id: "#10479",
    name: "Noah Patel",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    product: "Smart Watch S2",
    date: "Sep 27, 2026",
    amount: "$319.00",
    payment: "Visa",
    status: "Delivered",
  },
  {
    id: "#10478",
    name: "Emma Brooks",
    img: "https://randomuser.me/api/portraits/women/21.jpg",
    product: "Ceramic Mug Set",
    date: "Sep 26, 2026",
    amount: "$48.00",
    payment: "Apple Pay",
    status: "Pending",
  },
  {
    id: "#10477",
    name: "Lucas Rivera",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
    product: "Desk Lamp Pro",
    date: "Sep 26, 2026",
    amount: "$89.90",
    payment: "PayPal",
    status: "Shipped",
  },
];

const STATUS_STYLES = {
  Delivered:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  Shipped:
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300",
  Processing:
    "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
  Pending:
    "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

const TOP_PRODUCTS = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    revenue: "$59,760",
    sales: "482 sales",
    icon: Headphones,
    tint: "bg-[#eef1fc] dark:bg-indigo-400/10",
  },
  {
    name: "Leather Backpack",
    category: "Accessories",
    revenue: "$45,540",
    sales: "396 sales",
    icon: Backpack,
    tint: "bg-[#fff3ea] dark:bg-orange-400/10",
  },
  {
    name: "Running Sneakers",
    category: "Footwear",
    revenue: "$57,564",
    sales: "351 sales",
    icon: Footprints,
    tint: "bg-[#ecf5ec] dark:bg-emerald-400/10",
  },
  {
    name: "Smart Watch S2",
    category: "Electronics",
    revenue: "$91,553",
    sales: "287 sales",
    icon: Watch,
    tint: "bg-[#f6eef5] dark:bg-fuchsia-400/10",
  },
  {
    name: "Ceramic Mug Set",
    category: "Home",
    revenue: "$11,712",
    sales: "244 sales",
    icon: Coffee,
    tint: "bg-[#fdf3c8] dark:bg-yellow-400/10",
  },
];

const CUSTOMER_GROWTH = [
  12, 15, 17, 19, 22, 24, 27, 29, 33, 38, 44,
].map((v, i) => ({ i, v }));

const LOW_STOCK = [
  {
    name: "Ceramic Mug Set",
    sku: "HM-2041",
    stock: 6,
    max: 60,
    level: "Critical",
  },
  {
    name: "Desk Lamp Pro",
    sku: "HM-1187",
    stock: 14,
    max: 80,
    level: "Low",
  },
  {
    name: "Wireless Headphones",
    sku: "EL-0932",
    stock: 18,
    max: 120,
    level: "Low",
  },
  {
    name: "Yoga Mat Plus",
    sku: "FT-3310",
    stock: 4,
    max: 50,
    level: "Critical",
  },
];

const LEVEL_STYLES = {
  Critical: {
    pill: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
    dot: "bg-red-500",
    bar: "bg-red-500",
  },
  Low: {
    pill: "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
    dot: "bg-amber-600",
    bar: "bg-amber-500",
  },
};

/* -------------------------------------------------------------------------- */
/* Components                                                                  */
/* -------------------------------------------------------------------------- */

const range = (min, max, step) => {
  const out = [];

  for (let v = min; v <= max; v += step) {
    out.push(v);
  }

  return out;
};

const formatMoney = (v) =>
  v >= 1000 ? `$${Number((v / 1000).toFixed(1))}k` : `$${v}`;

function Card({ className = "", children }) {
  return (
    <section
      className={`rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-white/10 dark:bg-[#16171c] ${className}`}
    >
      {children}
    </section>
  );
}

function CardHeader({ title, action, to = "#", children }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <h2 className="text-xl font-semibold leading-snug text-gray-900 dark:text-white">
        {title}
      </h2>

      {children}

      {action && (
        <Link
          to={to}
          className="shrink-0 text-[15px] font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
        >
          {action}
        </Link>
      )}
    </div>
  );
}

function TrendPill({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-600 dark:bg-white/10 dark:text-emerald-400">
      <TrendingUp size={15} />
      {children}
    </span>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div
      className={`rounded-3xl border border-black/[0.04] p-6 dark:border-white/10 ${stat.tint}`}
    >
      <div className="flex items-start justify-between">
        <p className="text-[17px] text-gray-500 dark:text-gray-400">
          {stat.label}
        </p>

        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-gray-900 dark:bg-white/10 dark:text-gray-100">
          <Icon size={22} />
        </span>
      </div>

      <p className="mt-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
        {stat.value}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <TrendPill>{stat.change}</TrendPill>

        <span className="text-[15px] leading-tight text-gray-500 dark:text-gray-400">
          {stat.note}
        </span>
      </div>
    </div>
  );
}

function RangeDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) =>
      ref.current &&
      !ref.current.contains(e.target) &&
      setOpen(false);

    document.addEventListener("mousedown", close);

    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 text-[17px] font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/10 dark:bg-[#16171c] dark:text-gray-100 dark:hover:bg-white/5"
      >
        <CalendarDays size={22} />
        {value}
        <ChevronDown
          size={20}
          className={`ml-1 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-20 mt-2 w-full min-w-[200px] overflow-hidden rounded-2xl border border-gray-200 bg-white py-1 shadow-lg dark:border-white/10 dark:bg-[#16171c]"
        >
          {RANGE_OPTIONS.map((opt) => (
            <li key={opt}>
              <button
                role="option"
                aria-selected={opt === value}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full px-5 py-2.5 text-left text-[15px] transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${
                  opt === value
                    ? "font-semibold text-indigo-600 dark:text-indigo-400"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const rev = payload.find((p) => p.dataKey === "revenue");
  const ord = payload.find((p) => p.dataKey === "orders");

  return (
    <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm shadow-lg dark:border-white/10 dark:bg-[#1c1d23]">
      <p className="mb-1 font-semibold text-gray-900 dark:text-white">
        {label}
      </p>

      {rev && (
        <p className="text-indigo-600 dark:text-indigo-300">
          Revenue: ${rev.value.toLocaleString()}
        </p>
      )}

      {ord && (
        <p className="text-gray-500 dark:text-gray-400">
          Orders: {ord.value.toLocaleString()}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                    */
/* -------------------------------------------------------------------------- */

function SalesOverview() {
  const [tab, setTab] = useState("7 days");
  const cfg = SALES[tab];
  const axis = { fill: "#8b8fa3", fontSize: 15 };

  return (
    <Card className="mt-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Sales Overview
        </h2>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-5 text-[15px] text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-600" />
              Revenue
            </span>

            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-200" />
              Orders
            </span>
          </div>

          <div
            role="tablist"
            className="flex rounded-2xl border border-gray-200 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/5"
          >
            {Object.keys(SALES).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`rounded-xl px-4 py-2 text-[15px] font-medium transition-colors ${
                  tab === key
                    ? "bg-white text-gray-900 shadow-sm dark:bg-white/10 dark:text-white"
                    : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-[380px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={cfg.data}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#e8eaf0"
              strokeOpacity={0.9}
            />

            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={axis}
              interval={cfg.data.length > 12 ? 2 : 0}
              dy={10}
            />

            <YAxis
              yAxisId="rev"
              axisLine={false}
              tickLine={false}
              tick={axis}
              width={56}
              domain={[cfg.rev[0], cfg.rev[1]]}
              ticks={range(...cfg.rev)}
              tickFormatter={formatMoney}
            />

            <YAxis
              yAxisId="ord"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={axis}
              width={44}
              domain={[cfg.ord[0], cfg.ord[1]]}
              ticks={range(...cfg.ord)}
            />

            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: "rgba(99,102,241,0.05)" }}
            />

            <Bar
              yAxisId="ord"
              dataKey="orders"
              fill="#c7d0ff"
              radius={[10, 10, 0, 0]}
              maxBarSize={42}
            />

            <Area
              yAxisId="rev"
              dataKey="revenue"
              type="monotone"
              stroke="#4f46e5"
              strokeWidth={3}
              fill="url(#revFill)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0, fill: "#4f46e5" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function RecentOrders() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader
        title="Recent Orders"
        action="View all orders"
        to="/orders"
      />

      <div className="-mx-1 overflow-x-auto pb-3">
        <table className="w-full min-w-[900px] text-left text-[16px]">
          <thead>
            <tr className="bg-gray-50 text-[15px] font-medium text-gray-500 dark:bg-white/5 dark:text-gray-400">
              {[
                "Order",
                "Customer",
                "Product",
                "Date",
                "Amount",
                "Payment",
                "Status",
              ].map((h, i) => (
                <th
                  key={h}
                  className={`px-4 py-4 font-medium ${
                    i === 0 ? "rounded-l-xl" : ""
                  } ${i === 6 ? "rounded-r-xl" : ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {ORDERS.map((o) => (
              <tr
                key={o.id}
                className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-white/5 dark:hover:bg-white/5"
              >
                <td className="px-4 py-4 font-semibold text-gray-900 dark:text-white">
                  {o.id}
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={o.img}
                      alt={o.name}
                      className="h-12 w-12 rounded-full bg-gray-200 object-cover"
                    />

                    <span className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                      {o.name}
                    </span>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-gray-800 dark:text-gray-200">
                  {o.product}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-gray-500 dark:text-gray-400">
                  {o.date}
                </td>

                <td className="px-4 py-4 font-bold text-gray-900 dark:text-white">
                  {o.amount}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-gray-700 dark:text-gray-300">
                  {o.payment}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${STATUS_STYLES[o.status]}`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function TopSelling() {
  return (
    <Card>
      <CardHeader
        title="Top Selling Products"
        action="View all products"
        to="/products"
      />

      <ul>
        {TOP_PRODUCTS.map((p) => {
          const Icon = p.icon;

          return (
            <li
              key={p.name}
              className="flex items-center gap-4 border-b border-gray-100 py-4 first:pt-1 last:border-0 dark:border-white/5"
            >
              <span
                className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl text-gray-800 dark:text-gray-200 ${p.tint}`}
              >
                <Icon size={22} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[17px] font-medium text-gray-900 dark:text-white">
                  {p.name}
                </p>

                <p className="text-[15px] text-gray-500 dark:text-gray-400">
                  {p.category}
                </p>
              </div>

              <div className="text-right">
                <p className="text-[17px] font-bold text-gray-900 dark:text-white">
                  {p.revenue}
                </p>

                <p className="text-[15px] text-gray-500 dark:text-gray-400">
                  {p.sales}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function CustomerOverview() {
  return (
    <Card className="lg:col-span-2">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Customer Overview
        </h2>

        <span className="flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1.5 text-[15px] font-medium text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          +12.4% growth
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          ["New customers", "684"],
          ["Returning customers", "1,129"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-gray-200 p-5 dark:border-white/10"
          >
            <p className="text-[16px] text-gray-500 dark:text-gray-400">
              {label}
            </p>

            <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-[16px]">
        <span className="text-gray-500 dark:text-gray-400">
          New vs. returning
        </span>

        <span className="text-gray-500 dark:text-gray-400">
          <b className="font-semibold text-gray-900 dark:text-white">38%</b> / 62%
        </span>
      </div>

      <div className="mt-3 flex h-3.5 overflow-hidden rounded-full bg-indigo-200">
        <div className="h-full w-[38%] rounded-full bg-indigo-600" />
      </div>

      <div className="mt-6 flex items-center justify-between text-[16px]">
        <span className="text-gray-500 dark:text-gray-400">
          Customer growth
        </span>

        <span className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
          <TrendingUp size={15} /> +12.4%
        </span>
      </div>

      <div className="mt-3 h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={CUSTOMER_GROWTH}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="growthFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.16} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.12} />
              </linearGradient>
            </defs>

            <YAxis hide domain={[0, "dataMax"]} />

            <Area
              dataKey="v"
              type="monotone"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#growthFill)"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function LowStock() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader
        title="Low Stock Products"
        action="Manage inventory"
        to="/inventory"
      />

      <ul>
        {LOW_STOCK.map((p) => {
          const s = LEVEL_STYLES[p.level];

          return (
            <li
              key={p.sku}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-gray-100 py-5 first:pt-1 last:border-0 dark:border-white/5"
            >
              <div className="min-w-[180px] flex-1">
                <p className="text-[18px] font-medium text-gray-900 dark:text-white">
                  {p.name}
                </p>

                <p className="text-[15px] text-gray-500 dark:text-gray-400">
                  SKU {p.sku}
                </p>
              </div>

              <div className="w-[165px]">
                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                  <div
                    className={`h-full rounded-full ${s.bar}`}
                    style={{ width: `${(p.stock / p.max) * 100}%` }}
                  />
                </div>

                <p className="mt-1 text-center text-[15px] text-gray-500 dark:text-gray-400">
                  {p.stock} / {p.max} units
                </p>
              </div>

              <span
                className={`flex w-[110px] items-center justify-center gap-2 rounded-full py-1.5 text-[16px] font-medium ${s.pill}`}
              >
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                {p.level}
              </span>

              <button className="rounded-xl border border-gray-200 px-5 py-2.5 text-[16px] font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/10 dark:text-gray-100 dark:hover:bg-white/5">
                Reorder
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function Footer() {
  return (
    <footer className="-mx-6 -mb-6 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-white px-6 py-6 text-[16px] text-gray-500 dark:border-white/10 dark:bg-[#0f1014] dark:text-gray-400">
      <p>© 2026 Khamba Inc. All rights reserved.</p>

      <nav className="flex items-center gap-6">
        <a href="#" className="hover:text-gray-900 dark:hover:text-white">
          Privacy
        </a>

        <a href="#" className="hover:text-gray-900 dark:hover:text-white">
          Terms
        </a>

        <a href="#" className="hover:text-gray-900 dark:hover:text-white">
          Help &amp; Support
        </a>

        <span>v1.0.0</span>
      </nav>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export default function Dashboard1() {
  const [range, setRange] = useState("Last 7 days");

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            Welcome back, Alex!
          </h1>

          <p className="mt-1 text-[18px] text-gray-500 dark:text-gray-400">
            Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <RangeDropdown value={range} onChange={setRange} />

          <button className="flex h-14 items-center gap-3 rounded-2xl bg-[#111827] px-6 text-[17px] font-semibold text-white transition-colors hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
            <FileChartColumn size={22} />
            View report
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <SalesOverview />

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <RecentOrders />
        <TopSelling />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <CustomerOverview />
        <LowStock />
      </div>

      <Footer />

      <button
        aria-label="Customize theme"
        className="fixed right-0 top-1/2 z-30 -translate-y-1/2 rounded-l-2xl border border-r-0 border-gray-200 bg-white p-4 text-gray-900 shadow-md transition-colors hover:bg-gray-50 dark:border-white/10 dark:bg-[#16171c] dark:text-gray-100"
      >
        <Palette size={22} />
      </button>
    </div>
  );
}