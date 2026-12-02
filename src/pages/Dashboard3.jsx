
import {
  Download,
  FileText,
  Wallet,
  TrendingUp,
  Coffee,
  LampDesk,
  Dumbbell,
  Headphones,
} from "lucide-react";
import { Link } from "react-router-dom";

const REVENUE = {
  value: "$245,450",
  change: "+14.9%",
};

const TOP_CUSTOMERS = [
  { name: "Sophia Nguyen", orders: 41, total: "$6,104" },
  { name: "James Walker", orders: 26, total: "$3,990" },
  { name: "Olivia Martin", orders: 34, total: "$4,820" },
  { name: "Liam Carter", orders: 9, total: "$1,291" },
];

const AVATARS = {
  "Sophia Nguyen": "https://randomuser.me/api/portraits/women/68.jpg",
  "James Walker": "https://randomuser.me/api/portraits/men/32.jpg",
  "Olivia Martin": "https://randomuser.me/api/portraits/women/44.jpg",
  "Liam Carter": "https://randomuser.me/api/portraits/men/85.jpg",
  "Noah Patel": "https://randomuser.me/api/portraits/men/75.jpg",
};

const STOCK_ALERTS = [
  { name: "Ceramic Mug Set", left: 6, level: "Critical" },
  { name: "Desk Lamp Pro", left: 14, level: "Low" },
  { name: "Yoga Mat Plus", left: 0, level: "Out" },
  { name: "Wireless Headphones", left: 18, level: "Low" },
];

const PRODUCT_ICONS = {
  "Ceramic Mug Set": Coffee,
  "Desk Lamp Pro": LampDesk,
  "Yoga Mat Plus": Dumbbell,
  "Wireless Headphones": Headphones,
};

const PRODUCT_ICON_STYLES = {
  "Ceramic Mug Set":
    "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
  "Desk Lamp Pro":
    "bg-orange-100 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300",
  "Yoga Mat Plus":
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  "Wireless Headphones":
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300",
};

const CATEGORIES = [
  { name: "Electronics", pct: 34, color: "#4f46e5" },
  { name: "Accessories", pct: 22, color: "#f97316" },
  { name: "Footwear", pct: 18, color: "#10b981" },
  { name: "Home", pct: 16, color: "#f59e0b" },
];

const CATEGORY_TOTAL = CATEGORIES.reduce(
  (total, category) => total + category.pct,
  0
);

const PIE_GRADIENT = (() => {
  let currentPercentage = 0;

  const slices = CATEGORIES.map((category) => {
    const start = currentPercentage;
    currentPercentage += (category.pct / CATEGORY_TOTAL) * 100;

    return `${category.color} ${start}% ${currentPercentage}%`;
  });

  return `conic-gradient(${slices.join(", ")})`;
})();

const RECENT_ORDERS = [
  {
    id: "#10482",
    customer: "Olivia Martin",
    product: "Wireless Headphones",
    amount: "$249.00",
    status: "Delivered",
  },
  {
    id: "#10481",
    customer: "Liam Carter",
    product: "Leather Backpack",
    amount: "$129.50",
    status: "Processing",
  },
  {
    id: "#10480",
    customer: "Sophia Nguyen",
    product: "Running Sneakers",
    amount: "$164.00",
    status: "Shipped",
  },
  {
    id: "#10479",
    customer: "Noah Patel",
    product: "Smart Watch S2",
    amount: "$319.00",
    status: "Pending",
  },
];

const STATUS_STYLES = {
  Delivered:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  Processing:
    "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
  Shipped:
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300",
  Pending:
    "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

const LEVEL_STYLES = {
  Critical:
    "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
  Low:
    "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  Out:
    "bg-gray-900 text-white dark:bg-white dark:text-gray-900",
};

const REPORT = [
  { label: "Total revenue", value: "$245,450", change: "+14.9%" },
  { label: "Total orders", value: "1,284", change: "+8.2%" },
  { label: "New customers", value: "684", change: "+12.4%" },
  { label: "Avg. order value", value: "$192.40", change: "+5.7%" },
];

function Card({ className = "", children }) {
  return (
    <section
      className={`rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-white/10 dark:bg-[#16171c] ${className}`}
    >
      {children}
    </section>
  );
}

function CardHeader({ title, action, to }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>

      {action && to && (
        <Link
          to={to}
          className="text-[15px] font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
        >
          {action}
        </Link>
      )}
    </div>
  );
}

export default function Dashboard3() {
  return (
    <div className="mx-auto max-w-[1500px]">

      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            Overview
          </h1>

          <p className="mt-1 text-[18px] text-gray-500 dark:text-gray-400">
            A feed-style summary of revenue, top customers and stock alerts.
          </p>
        </div>

        <button className="flex h-14 items-center gap-3 rounded-2xl bg-[#111827] px-6 text-[17px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
          <Download size={22} />
          Download report
        </button>
      </div>

      {/* REVENUE AND TOP CUSTOMERS */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">

        <div className="rounded-3xl border border-black/[0.04] bg-[#fff3ea] p-6 dark:border-white/10 dark:bg-orange-400/10">
          <div className="flex items-start justify-between">
            <p className="text-[17px] text-gray-500 dark:text-gray-400">
              Total revenue (this month)
            </p>

            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-gray-900 dark:bg-white/10 dark:text-gray-100">
              <Wallet size={22} />
            </span>
          </div>

          <p className="mt-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            {REVENUE.value}
          </p>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-600 dark:bg-white/10 dark:text-emerald-400">
            <TrendingUp size={15} />
            {REVENUE.change} vs last month
          </span>
        </div>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Top Customers"
            action="View all"
            to="/customers"
          />

          <ul>
            {TOP_CUSTOMERS.map((c, i) => (
              <li
                key={c.name}
                className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0 dark:border-white/5"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700 dark:bg-white/10 dark:text-gray-200">
                    {i + 1}
                  </span>

                  <img
                    src={AVATARS[c.name]}
                    alt={c.name}
                    className="h-12 w-12 rounded-full bg-gray-200 object-cover"
                  />

                  <div>
                    <p className="text-[16px] font-medium text-gray-900 dark:text-white">
                      {c.name}
                    </p>

                    <p className="text-[14px] text-gray-500 dark:text-gray-400">
                      {c.orders} orders
                    </p>
                  </div>
                </div>

                <p className="text-[16px] font-bold text-gray-900 dark:text-white">
                  {c.total}
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* INVENTORY AND SALES */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">

        {/* INVENTORY ALERTS */}
        <Card>
          <CardHeader
            title="Inventory Alerts"
            action="Manage"
            to="/inventory"
          />

          <ul>
            {STOCK_ALERTS.map((s) => {
              const Icon = PRODUCT_ICONS[s.name];

              return (
                <li
                  key={s.name}
                  className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0 dark:border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${PRODUCT_ICON_STYLES[s.name]}`}
                    >
                      <Icon size={21} />
                    </span>

                    <div>
                      <p className="text-[16px] font-medium text-gray-900 dark:text-white">
                        {s.name}
                      </p>

                      <p className="text-[14px] text-gray-500 dark:text-gray-400">
                        {s.left} left
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${LEVEL_STYLES[s.level]}`}
                  >
                    {s.level}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* SALES BY CATEGORY PIE CHART */}
        <Card>
          <CardHeader title="Sales by Category" />

          <div className="flex flex-col items-center gap-8 py-4 sm:flex-row sm:justify-around">

            <div className="relative h-52 w-52 shrink-0 rounded-full">
              <div
                className="h-full w-full rounded-full"
                style={{ background: PIE_GRADIENT }}
              />

              <div className="absolute inset-0 m-auto flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white dark:bg-[#16171c]">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {CATEGORY_TOTAL}%
                </span>

                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Total sales
                </span>
              </div>
            </div>

            <ul className="w-full space-y-5">
              {CATEGORIES.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: c.color }}
                    />

                    <span className="text-[15px] text-gray-700 dark:text-gray-300">
                      {c.name}
                    </span>
                  </div>

                  <span className="text-[15px] font-semibold text-gray-900 dark:text-white">
                    {c.pct}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      {/* RECENT ORDERS */}
      <Card className="mt-6">
        <CardHeader
          title="Recent Orders"
          action="View all orders"
          to="/orders"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-[16px]">
            <thead>
              <tr className="bg-gray-50 text-[15px] font-medium text-gray-500 dark:bg-white/5 dark:text-gray-400">
                <th className="px-4 py-4 font-medium">Order</th>
                <th className="px-4 py-4 font-medium">Customer</th>
                <th className="px-4 py-4 font-medium">Product</th>
                <th className="px-4 py-4 font-medium">Amount</th>
                <th className="px-4 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {RECENT_ORDERS.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-gray-100 last:border-0 dark:border-white/5"
                >
                  <td className="px-4 py-4 font-semibold text-gray-900 dark:text-white">
                    {o.id}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={AVATARS[o.customer]}
                        alt={o.customer}
                        className="h-12 w-12 rounded-full bg-gray-200 object-cover"
                      />

                      <span className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        {o.customer}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-gray-800 dark:text-gray-200">
                    {o.product}
                  </td>

                  <td className="px-4 py-4 font-bold text-gray-900 dark:text-white">
                    {o.amount}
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

      {/* STORE REPORT */}
      <Card className="mt-6">
        <CardHeader title="Store Report (Last 7 days)" />

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {REPORT.map((r) => (
            <li
              key={r.label}
              className="rounded-2xl border border-gray-200 p-5 dark:border-white/10"
            >
              <p className="text-[15px] text-gray-500 dark:text-gray-400">
                {r.label}
              </p>

              <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                {r.value}
              </p>

              <p className="mt-1 text-[15px] font-medium text-emerald-600 dark:text-emerald-400">
                {r.change}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-[16px] font-medium text-gray-900 hover:bg-gray-50 dark:border-white/10 dark:text-gray-100 dark:hover:bg-white/5">
            <FileText size={18} />
            Open analytics
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-[16px] font-medium text-gray-900 hover:bg-gray-50 dark:border-white/10 dark:text-gray-100 dark:hover:bg-white/5">
            <Download size={18} />
            Download CSV
          </button>
        </div>
      </Card>

      {/* FOOTER */}
      <footer className="-mx-6 -mb-6 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-white px-6 py-6 text-[16px] text-gray-500 dark:border-white/10 dark:bg-[#0f1014] dark:text-gray-400">
        <p>© 2026 Khamba Inc. All rights reserved.</p>

        <nav className="flex items-center gap-6">
          <a
            href="#"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            Privacy
          </a>

          <a
            href="#"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            Terms
          </a>

          <a
            href="#"
            className="hover:text-gray-900 dark:hover:text-white"
          >
            Help &amp; Support
          </a>

          <span>v1.0.0</span>
        </nav>
      </footer>
    </div>
  );
}
