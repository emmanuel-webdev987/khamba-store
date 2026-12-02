import { useState } from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Check,
  Download,
  Eye,
  FileText,
  Monitor,
  ReceiptText,
  RotateCcw,
  ShoppingBag,
  Smartphone,
  Tablet,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";

// ==============================
// DASHBOARD STATISTICS
// ==============================

const STATS = [
  {
    label: "Visitors",
    value: "18,420",
    change: "+6.2%",
    icon: Eye,
    tint: "bg-[#eef1fc] dark:bg-indigo-400/10",
  },
  {
    label: "Sales",
    value: "$42,180",
    change: "+9.1%",
    icon: Wallet,
    tint: "bg-[#fff3ea] dark:bg-orange-400/10",
  },
  {
    label: "Conversion",
    value: "3.4%",
    change: "+0.3%",
    icon: Target,
    tint: "bg-[#ecf5ec] dark:bg-emerald-400/10",
  },
  {
    label: "Avg. order",
    value: "$128.40",
    change: "+2.1%",
    icon: ReceiptText,
    tint: "bg-[#f6eef5] dark:bg-fuchsia-400/10",
  },
  {
    label: "Refund rate",
    value: "1.2%",
    change: "-0.4%",
    icon: RotateCcw,
    tint: "bg-[#fdf3c8] dark:bg-yellow-400/10",
  },
];

// ==============================
// WEEKLY SALES CHART DATA
// ==============================

const WEEKLY_SALES = [
  { day: "Mon", sales: 5000 },
  { day: "Tue", sales: 5800 },
  { day: "Wed", sales: 5400 },
  { day: "Thu", sales: 6600 },
  { day: "Fri", sales: 7600 },
  { day: "Sat", sales: 6400 },
  { day: "Sun", sales: 5380 },
];

// ==============================
// RECENT ACTIVITY
// ==============================

const ACTIVITY = [
  {
    text: "Olivia Martin placed order #10482",
    time: "2 minutes ago",
  },
  {
    text: "Payment confirmed for order #10481",
    time: "18 minutes ago",
  },
  {
    text: "Ceramic Mug Set fell below reorder point",
    time: "1 hour ago",
  },
  {
    text: "New review submitted for Running Sneakers",
    time: "3 hours ago",
  },
  {
    text: "Grace Miller accepted a team invite",
    time: "Yesterday",
  },
  {
    text: "Order #10477 marked as delivered",
    time: "Yesterday",
  },
];

// ==============================
// TASKS
// ==============================

const INITIAL_TASKS = [
  { text: "Approve 2 pending reviews", done: false },
  { text: "Reorder Ceramic Mug Set stock", done: false },
  { text: "Reply to support ticket #4421", done: true },
  { text: "Publish Black Friday campaign", done: false },
  { text: "Review new team invite", done: true },
];

// ==============================
// DEVICE ANALYTICS
// ==============================

const DEVICES = [
  {
    name: "Desktop",
    pct: 58,
    icon: Monitor,
    bar: "bg-indigo-600",
  },
  {
    name: "Mobile",
    pct: 34,
    icon: Smartphone,
    bar: "bg-emerald-500",
  },
  {
    name: "Tablet",
    pct: 8,
    icon: Tablet,
    bar: "bg-amber-500",
  },
];

// ==============================
// REPORT DATA
// ==============================

const REPORT = [
  {
    metric: "Total revenue",
    value: "$245,450",
    change: "+14.9%",
  },
  {
    metric: "Total orders",
    value: "1,284",
    change: "+8.2%",
  },
  {
    metric: "New customers",
    value: "684",
    change: "+12.4%",
  },
  {
    metric: "Avg. order value",
    value: "$192.40",
    change: "+5.7%",
  },
];

// ==============================
// REUSABLE CARD COMPONENT
// ==============================

function Card({ className = "", children }) {
  return (
    <section
      className={`rounded-3xl border border-gray-100 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#16171c] ${className}`}
    >
      {children}
    </section>
  );
}

// ==============================
// CARD TITLE COMPONENT
// ==============================

function CardTitle({ children }) {
  return (
    <h2 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
      {children}
    </h2>
  );
}

// ==============================
// STATISTICS CARD
// ==============================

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

      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-600 dark:bg-white/10 dark:text-emerald-400">
        <TrendingUp size={15} />
        {stat.change}
      </span>
    </div>
  );
}

// ==============================
// MAIN DASHBOARD COMPONENT
// ==============================

export default function Dashboard2() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const [period, setPeriod] = useState("This month");

  const openCount = tasks.filter((task) => !task.done).length;

  // Toggle task completion
  const toggleTask = (index) => {
    setTasks((list) =>
      list.map((task, i) =>
        i === index
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  // Download report
  const downloadReport = () => {
    const reportText = REPORT.map(
      (item) =>
        `${item.metric}: ${item.value} (${item.change})`
    ).join("\n");

    const blob = new Blob([reportText], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "dashboard-report.txt";

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">

      {/* ================= HEADER ================= */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            Good afternoon, Alex!
          </h1>

          <p className="mt-1 text-[18px] text-gray-500 dark:text-gray-400">
            Here's your performance snapshot for this month.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          <div className="flex rounded-2xl border border-gray-200 bg-white p-1 dark:border-white/10 dark:bg-[#16171c]">
            {["This week", "This month", "This quarter"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`rounded-xl px-4 py-2 text-sm font-medium ${
                  period === p
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "text-gray-500 hover:text-gray-800 dark:text-gray-400"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={downloadReport}
            className="flex h-14 items-center gap-3 rounded-2xl bg-[#111827] px-6 text-[17px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            <Download size={22} />
            Download report
          </button>

        </div>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      {/* ================= SALES CHART ================= */}

      <div className="grid gap-6 lg:grid-cols-3">

        <Card className="lg:col-span-2">
          <CardTitle>Weekly Sales</CardTitle>

          <p className="-mt-3 mb-4 text-[15px] text-gray-500 dark:text-gray-400">
            Mon-Sun, {period.toLowerCase()}
          </p>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={WEEKLY_SALES}
                margin={{
                  top: 8,
                  right: 8,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="salesFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#4f46e5"
                      stopOpacity={0.2}
                    />

                    <stop
                      offset="100%"
                      stopColor="#4f46e5"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  vertical={false}
                  stroke="#e8eaf0"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#8b8fa3",
                    fontSize: 14,
                  }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#8b8fa3",
                    fontSize: 14,
                  }}
                  tickFormatter={(value) =>
                    `$${value / 1000}k`
                  }
                  width={56}
                />

                <Tooltip
                  formatter={(value) => [
                    `$${Number(value).toLocaleString()}`,
                    "Sales",
                  ]}
                />

                <Area
                  dataKey="sales"
                  type="monotone"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  fill="url(#salesFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* ================= MONTHLY GOAL ================= */}

        <Card>
          <CardTitle>Monthly Goal</CardTitle>

          <p className="text-[15px] text-gray-500 dark:text-gray-400">
            Target: $60,000
          </p>

          <p className="mt-2 text-4xl font-bold text-gray-900 dark:text-white">
            72%
          </p>

          <p className="mt-1 text-[15px] text-gray-500 dark:text-gray-400">
            $43,200 of $60,000 reached
          </p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
            <div className="h-full w-[72%] rounded-full bg-indigo-600" />
          </div>

          <p className="mt-4 text-[15px] font-medium text-emerald-600 dark:text-emerald-400">
            On track to hit this month's goal.
          </p>
        </Card>

      </div>

      {/* ================= ACTIVITY & TASKS ================= */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* RECENT ACTIVITY */}

        <Card>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>

            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">
              View all
            </button>
          </div>

          <div className="space-y-5">
            {ACTIVITY.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                  {index === 0 ? (
                    <ShoppingBag size={19} />
                  ) : (
                    <FileText size={19} />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {item.text}
                  </p>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* TASK MANAGER */}

        <Card>
          <div className="flex items-center justify-between">
            <CardTitle>Tasks</CardTitle>

            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
              {openCount} remaining
            </span>
          </div>

          <div className="space-y-4">
            {tasks.map((task, index) => (
              <button
                key={index}
                onClick={() => toggleTask(index)}
                className="flex w-full items-center gap-3 text-left"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                    task.done
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {task.done && <Check size={15} />}
                </span>

                <span
                  className={`text-sm ${
                    task.done
                      ? "text-gray-400 line-through"
                      : "text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {task.text}
                </span>
              </button>
            ))}
          </div>
        </Card>

      </div>

      {/* ================= DEVICE ANALYTICS ================= */}

      <div className="grid gap-6 lg:grid-cols-2">

        <Card>
          <CardTitle>Visitors by Device</CardTitle>

          <div className="space-y-6">
            {DEVICES.map((device) => {
              const Icon = device.icon;

              return (
                <div key={device.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon
                        size={20}
                        className="text-gray-500 dark:text-gray-400"
                      />

                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        {device.name}
                      </span>
                    </div>

                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {device.pct}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full ${device.bar}`}
                      style={{
                        width: `${device.pct}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* ================= PERFORMANCE REPORT ================= */}

        <Card>
          <div className="flex items-center justify-between">
            <CardTitle>Performance Report</CardTitle>

            <FileText
              size={22}
              className="text-gray-400"
            />
          </div>

          <div className="space-y-5">
            {REPORT.map((item) => (
              <div
                key={item.metric}
                className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 dark:border-white/10"
              >
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.metric}
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                    {item.value}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </Card>

      </div>

    </div>
  );
}