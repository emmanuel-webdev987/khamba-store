
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  RotateCcw,
  Clock,
  DollarSign,
  TrendingDown,
} from "lucide-react";

const returnsData = [
  {
    rma: "RMA-2201",
    order: "#10474",
    initials: "MR",
    customer: "Mia Rossi",
    email: "mia.rossi@mail.com",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    product: "Desk Lamp Pro",
    reason: "Damaged in transit",
    amount: "$75.00",
    status: "Requested",
  },
  {
    rma: "RMA-2198",
    order: "#10469",
    initials: "NP",
    customer: "Noah Patel",
    email: "noah.patel@mail.com",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    product: "Smart Watch S2",
    reason: "Changed mind",
    amount: "$319.00",
    status: "Approved",
  },
  {
    rma: "RMA-2195",
    order: "#10460",
    initials: "EB",
    customer: "Emma Brooks",
    email: "emma.brooks@mail.com",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    product: "Ceramic Mug Set",
    reason: "Wrong item received",
    amount: "$48.00",
    status: "Refunded",
  },
  {
    rma: "RMA-2190",
    order: "#10452",
    initials: "LC",
    customer: "Liam Carter",
    email: "liam.carter@mail.com",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    product: "Leather Backpack",
    reason: "Not as described",
    amount: "$129.50",
    status: "Rejected",
  },
  {
    rma: "RMA-2188",
    order: "#10448",
    initials: "AT",
    customer: "Ava Thompson",
    email: "ava.thompson@mail.com",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    product: "Yoga Mat Plus",
    reason: "Defective product",
    amount: "$59.00",
    status: "Refunded",
  },
  {
    rma: "RMA-2181",
    order: "#10440",
    initials: "EK",
    customer: "Ethan Kim",
    email: "ethan.kim@mail.com",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    product: "Canvas Tote",
    reason: "Size / fit issue",
    amount: "$36.00",
    status: "Approved",
  },
  {
    rma: "RMA-2176",
    order: "#10432",
    initials: "JW",
    customer: "James Walker",
    email: "james.walker@mail.com",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
    product: "Running Sneakers",
    reason: "Changed mind",
    amount: "$164.00",
    status: "Requested",
  },
];

const tabs = [
  { label: "All", count: 7 },
  { label: "Requested", count: 2 },
  { label: "Approved", count: 2 },
  { label: "Refunded", count: 2 },
  { label: "Rejected", count: 1 },
];

const statusStyles = {
  Requested: "bg-yellow-50 text-yellow-700",
  Approved: "bg-blue-50 text-blue-700",
  Refunded: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-600",
};

const stats = [
  {
    title: "Total returns",
    value: "7",
    subtitle: "Last 30 days",
    icon: RotateCcw,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    title: "Pending approval",
    value: "2",
    subtitle: "Needs review",
    icon: Clock,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
  {
    title: "Refunded amount",
    value: "$107.00",
    subtitle: "This month",
    icon: DollarSign,
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
  },
  {
    title: "Return rate",
    value: "2.4%",
    subtitle: "-0.3% vs last month",
    icon: TrendingDown,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50",
  },
];

export default function Returns() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filteredReturns = useMemo(() => {
    return returnsData.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.rma.toLowerCase().includes(query) ||
        item.order.toLowerCase().includes(query) ||
        item.customer.toLowerCase().includes(query) ||
        item.product.toLowerCase().includes(query);

      const matchesTab =
        activeTab === "All" || item.status === activeTab;

      return matchesSearch && matchesTab;
    });
  }, [search, activeTab]);

  const exportCSV = () => {
    const headers = [
      "Return ID",
      "Order",
      "Customer",
      "Product",
      "Reason",
      "Amount",
      "Status",
    ];

    const rows = filteredReturns.map((item) => [
      item.rma,
      item.order,
      item.customer,
      item.product,
      item.reason,
      item.amount,
      item.status,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "khamba-returns.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-4 text-gray-900 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Returns
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review return requests and process refunds.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-500">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Returns Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Tabs */}
        <div className="border-b border-gray-100 px-5 pt-4">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeTab === tab.label
                    ? "bg-black text-white"
                    : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                }`}
              >
                {tab.label}

                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    activeTab === tab.label
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="border-b border-gray-100 p-4">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by RMA, order or customer..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-gray-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500">
                <th className="px-5 py-4">Return</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Reason</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReturns.map((item) => (
                <tr
                  key={item.rma}
                  className="transition hover:bg-gray-50"
                >
                  {/* Return ID */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.rma}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.order}
                    </p>
                  </td>

                  {/* Customer */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.customer}
                        className="h-9 w-9 rounded-full object-cover"
                      />

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {item.customer}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {item.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Product */}
                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">
                      {item.product}
                    </p>
                  </td>

                  {/* Reason */}
                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-600">
                      {item.reason}
                    </p>
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.amount}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredReturns.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-14 text-center text-sm text-gray-500"
                  >
                    No returns found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing {filteredReturns.length} of 7 returns
          </p>
        </div>
      </div>
    </div>
  );
}
