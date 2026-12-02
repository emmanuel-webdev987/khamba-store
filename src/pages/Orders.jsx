
import { useMemo, useState } from "react";
import {
  Download,
  Plus,
  ShoppingBag,
  Clock,
  Truck,
  RotateCcw,
  Search,
} from "lucide-react";

const SUMMARY = [
  {
    label: "Total orders",
    value: "1,284",
    note: "+8.2% vs last week",
    icon: ShoppingBag,
    tint: "bg-[#eef1fc] dark:bg-indigo-400/10",
  },
  {
    label: "Awaiting fulfilment",
    value: "126",
    note: "12 due today",
    icon: Clock,
    tint: "bg-[#fff3ea] dark:bg-orange-400/10",
  },
  {
    label: "Avg. fulfilment time",
    value: "1.8 days",
    note: "0.3 days faster",
    icon: Truck,
    tint: "bg-[#ecf5ec] dark:bg-emerald-400/10",
  },
  {
    label: "Refund rate",
    value: "2.4%",
    note: "+0.4% vs last week",
    icon: RotateCcw,
    tint: "bg-[#fdf3c8] dark:bg-yellow-400/10",
  },
];

const ORDERS = [
  {
    id: "#10482",
    date: "Sep 28, 2026, 9:10 AM",
    initials: "OM",
    customer: "Olivia Martin",
    email: "olivia.martin@mail.com",
    items: "1 item: Wireless Headphones",
    total: "$249.00",
    payment: "Paid",
    method: "Visa •• 4242",
    status: "Delivered",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: "#10481",
    date: "Sep 28, 2026, 8:44 AM",
    initials: "LC",
    customer: "Liam Carter",
    email: "liam.carter@mail.com",
    items: "1 item: Leather Backpack",
    total: "$129.50",
    payment: "Paid",
    method: "PayPal",
    status: "Processing",
    image: "https://randomuser.me/api/portraits/men/85.jpg",

  },
  {
    id: "#10480",
    date: "Sep 27, 2026, 4:05 PM",
    initials: "SN",
    customer: "Sophia Nguyen",
    email: "sophia.nguyen@mail.com",
    items: "1 item: Running Sneakers",
    total: "$164.00",
    payment: "Paid",
    method: "Mastercard •• 8812",
    status: "Shipped",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: "#10479",
    date: "Sep 27, 2026, 11:20 AM",
    initials: "NP",
    customer: "Noah Patel",
    email: "noah.patel@mail.com",
    items: "1 item: Smart Watch S2",
    total: "$319.00",
    payment: "Unpaid",
    method: "Visa •• 1190",
    status: "Pending",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: "#10478",
    date: "Sep 26, 2026, 2:52 PM",
    initials: "EB",
    customer: "Emma Brooks",
    email: "emma.brooks@mail.com",
    items: "1 item: Ceramic Mug Set",
    total: "$48.00",
    payment: "Refunded",
    method: "Apple Pay",
    status: "Cancelled",
    image: "https://randomuser.me/api/portraits/women/21.jpg?v=2",
  },
  {
    id: "#10477",
    date: "Sep 26, 2026, 9:31 AM",
    initials: "LR",
    customer: "Lucas Rivera",
    email: "lucas.rivera@mail.com",
    items: "1 item: Desk Lamp Pro",
    total: "$89.90",
    payment: "Paid",
    method: "PayPal",
    status: "Delivered",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    id: "#10476",
    date: "Sep 25, 2026, 6:18 PM",
    initials: "AT",
    customer: "Ava Thompson",
    email: "ava.thompson@mail.com",
    items: "2 items: Yoga Mat Plus +1 more",
    total: "$212.00",
    payment: "Paid",
    method: "Visa •• 7743",
    status: "Processing",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: "#10475",
    date: "Sep 25, 2026, 10:02 AM",
    initials: "EK",
    customer: "Ethan Kim",
    email: "ethan.kim@mail.com",
    items: "1 item: Canvas Tote",
    total: "$76.00",
    payment: "Paid",
    method: "Apple Pay",
    status: "Shipped",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: "#10474",
    date: "Sep 24, 2026, 1:47 PM",
    initials: "MR",
    customer: "Mia Rossi",
    email: "mia.rossi@mail.com",
    items: "2 items: Desk Lamp Pro +1 more",
    total: "$164.90",
    payment: "Paid",
    method: "Mastercard •• 5521",
    status: "Delivered",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
  },
  {
    id: "#10473",
    date: "Sep 24, 2026, 8:15 AM",
    initials: "JW",
    customer: "James Walker",
    email: "james.walker@mail.com",
    items: "1 item: Yoga Mat Plus",
    total: "$59.00",
    payment: "Unpaid",
    method: "PayPal",
    status: "Pending",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
  },
];

const TABS = [
  "All",
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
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
  Cancelled:
    "bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-300",
};

const PAYMENT_STYLES = {
  Paid: "text-emerald-700 dark:text-emerald-300",
  Unpaid: "text-amber-700 dark:text-amber-300",
  Refunded: "text-gray-500 dark:text-gray-400",
};

export default function Orders() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);

  const counts = useMemo(() => {
    const c = { All: ORDERS.length };

    TABS.slice(1).forEach((t) => {
      c[t] = ORDERS.filter((o) => o.status === t).length;
    });

    return c;
  }, []);

  const visible = ORDERS.filter(
    (o) =>
      (tab === "All" || o.status === tab) &&
      (o.id.toLowerCase().includes(query.toLowerCase()) ||
        o.customer.toLowerCase().includes(query.toLowerCase()) ||
        o.email.toLowerCase().includes(query.toLowerCase()) ||
        o.items.toLowerCase().includes(query.toLowerCase()))
  );

  const toggleOne = (id) =>
    setSelected((list) =>
      list.includes(id)
        ? list.filter((x) => x !== id)
        : [...list, id]
    );

  const allVisibleSelected =
    visible.length > 0 &&
    visible.every((o) => selected.includes(o.id));

  const toggleAll = () => {
    setSelected((list) =>
      allVisibleSelected
        ? list.filter((id) => !visible.some((o) => o.id === id))
        : [...new Set([...list, ...visible.map((o) => o.id)])]
    );
  };

  const exportCSV = () => {
    const headers = [
      "Order",
      "Date",
      "Customer",
      "Email",
      "Items",
      "Total",
      "Payment",
      "Method",
      "Status",
    ];

    const rows = visible.map((o) => [
      o.id,
      o.date,
      o.customer,
      o.email,
      o.items,
      o.total,
      o.payment,
      o.method,
      o.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1500px]">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            Orders
          </h1>

          <p className="mt-1 text-[18px] text-gray-500 dark:text-gray-400">
            Track, fulfil and manage every order from one place.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="flex h-14 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 text-[17px] font-medium text-gray-900 hover:bg-gray-50 dark:border-white/10 dark:bg-[#16171c] dark:text-gray-100 dark:hover:bg-white/5"
          >
            <Download size={20} />
            Export CSV
          </button>

          <button className="flex h-14 items-center gap-3 rounded-2xl bg-[#111827] px-6 text-[17px] font-semibold text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
            <Plus size={20} />
            New order
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {SUMMARY.map((s) => {
          const Icon = s.icon;

          return (
            <div
              key={s.label}
              className={`rounded-3xl border border-black/[0.04] p-6 dark:border-white/10 ${s.tint}`}
            >
              <div className="flex items-start justify-between">
                <p className="text-[17px] text-gray-500 dark:text-gray-400">
                  {s.label}
                </p>

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-gray-900 dark:bg-white/10 dark:text-gray-100">
                  <Icon size={22} />
                </span>
              </div>

              <p className="mt-5 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                {s.value}
              </p>

              <p className="mt-4 text-[15px] text-gray-500 dark:text-gray-400">
                {s.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* ORDERS TABLE */}
      <section className="mt-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-white/10 dark:bg-[#16171c]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* FILTER TABS */}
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

          {/* SEARCH */}
          <div className="flex h-11 w-full max-w-xs items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 dark:border-white/10 dark:bg-white/5">
            <Search size={18} className="text-gray-400" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order or customer"
              className="h-full w-full bg-transparent text-[15px] text-gray-900 placeholder:text-gray-400 outline-none dark:text-white"
            />
          </div>
        </div>

        {/* BULK ACTIONS */}
        {selected.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-indigo-50 px-5 py-3 dark:bg-indigo-400/10">
            <p className="text-[15px] font-medium text-indigo-700 dark:text-indigo-300">
              {selected.length} selected
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setSelected([])}
                className="rounded-xl px-4 py-2 text-[15px] font-medium text-gray-600 dark:text-gray-300"
              >
                Clear selection
              </button>
            </div>
          </div>
        )}

        {/* TABLE */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-[16px]">
            <thead>
              <tr className="bg-gray-50 text-[15px] font-medium text-gray-500 dark:bg-white/5 dark:text-gray-400">
                <th className="w-12 px-4 py-4">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleAll}
                    aria-label="Select all"
                  />
                </th>

                <th className="px-4 py-4 font-medium">Order</th>
                <th className="px-4 py-4 font-medium">Customer</th>
                <th className="px-4 py-4 font-medium">Items</th>
                <th className="px-4 py-4 font-medium">Total</th>
                <th className="px-4 py-4 font-medium">Payment</th>
                <th className="px-4 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {visible.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50 dark:border-white/5 dark:hover:bg-white/5"
                >
                  {/* CHECKBOX */}
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(o.id)}
                      onChange={() => toggleOne(o.id)}
                      aria-label={`Select ${o.id}`}
                    />
                  </td>

                  {/* ORDER */}
                  <td className="px-4 py-4">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {o.id}
                    </p>

                    <p className="mt-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {o.date}
                    </p>
                  </td>

                  {/* CUSTOMER */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          o.image ||
                          `https://i.pravatar.cc/96?u=${encodeURIComponent(o.email)}`
                        }
                        alt={o.customer}
                        className="h-12 w-12 rounded-full bg-gray-200 object-cover"
                      />

                      <div>
                        <p className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                          {o.customer}
                        </p>

                        <p className="text-[14px] text-gray-500 dark:text-gray-400">
                          {o.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* ITEMS */}
                  <td className="px-4 py-4 text-gray-700 dark:text-gray-300">
                    {o.items}
                  </td>

                  {/* TOTAL */}
                  <td className="px-4 py-4 font-bold text-gray-900 dark:text-white">
                    {o.total}
                  </td>

                  {/* PAYMENT */}
                  <td className="px-4 py-4">
                    <div>
                      <p className={`font-medium ${PAYMENT_STYLES[o.payment]}`}>
                        {o.payment}
                      </p>

                      <p className="mt-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {o.method}
                      </p>
                    </div>
                  </td>

                  {/* STATUS */}
                  <td className="px-4 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium ${STATUS_STYLES[o.status]}`}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}

              {visible.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-gray-500 dark:text-gray-400"
                  >
                    No orders match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[15px] text-gray-500 dark:text-gray-400">
          Showing {visible.length} of {ORDERS.length} orders
        </p>
      </section>
    </div>
  );
}
